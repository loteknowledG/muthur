import { unzipSync } from 'fflate';

const ARCHIVE_LIMIT = 15 * 1024 * 1024;
const ENTRY_LIMIT = 10 * 1024 * 1024;
const EXPANDED_LIMIT = 25 * 1024 * 1024;
const ENTRY_COUNT_LIMIT = 4096;
const utf8 = new TextDecoder('utf-8', { fatal: true });
const encoder = new TextEncoder();

export type LoadObject = { path: string; mediaType: string; bytes: number; sha256: string };
export type OpenedLoad = { name: string; manifest: any; index: any; scrap: any; content?: string };

function safePath(path: string) {
  return path.length > 0 && !path.startsWith('/') && !path.startsWith('\\') && !path.includes('\\') && !path.split('/').includes('..');
}

function findEndOfCentralDirectory(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const first = Math.max(0, bytes.length - 65_557);
  for (let offset = bytes.length - 22; offset >= first; offset--) {
    if (view.getUint32(offset, true) === 0x06054b50) return offset;
  }
  throw Error('This is not a readable ZIP-based Load.');
}

export function inspectZip(bytes: Uint8Array) {
  if (bytes.length > ARCHIVE_LIMIT) throw Error('Load exceeds the 15 MB archive limit.');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = findEndOfCentralDirectory(bytes);
  const disk = view.getUint16(end + 4, true);
  const centralDisk = view.getUint16(end + 6, true);
  const diskEntries = view.getUint16(end + 8, true);
  const entries = view.getUint16(end + 10, true);
  const centralSize = view.getUint32(end + 12, true);
  const centralOffset = view.getUint32(end + 16, true);
  const commentLength = view.getUint16(end + 20, true);
  if (end + 22 + commentLength !== bytes.length || disk || centralDisk || diskEntries !== entries) throw Error('Unsupported multi-disk ZIP Load.');
  if (entries === 0xffff || centralSize === 0xffffffff || centralOffset === 0xffffffff) throw Error('ZIP64 Loads are not supported.');
  if (entries > ENTRY_COUNT_LIMIT) throw Error('Load contains too many entries.');
  if (centralOffset + centralSize !== end || centralOffset + centralSize > bytes.length) throw Error('Malformed ZIP central directory.');

  let offset = centralOffset;
  let total = 0;
  for (let count = 0; count < entries; count++) {
    if (offset + 46 > end || view.getUint32(offset, true) !== 0x02014b50) throw Error('Malformed ZIP central directory.');
    const flags = view.getUint16(offset + 8, true);
    const compressed = view.getUint32(offset + 20, true);
    const expanded = view.getUint32(offset + 24, true);
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const entryCommentLength = view.getUint16(offset + 32, true);
    const next = offset + 46 + nameLength + extraLength + entryCommentLength;
    if (next > end || compressed === 0xffffffff || expanded === 0xffffffff) throw Error('Malformed or ZIP64 entry.');
    if (flags & 1) throw Error('Encrypted ZIP entries are not supported.');
    const path = utf8.decode(bytes.subarray(offset + 46, offset + 46 + nameLength));
    if (!safePath(path)) throw Error('Unsafe path detected.');
    if (expanded > ENTRY_LIMIT) throw Error('A Load entry exceeds 10 MB.');
    total += expanded;
    if (total > EXPANDED_LIMIT) throw Error('Expanded Load exceeds 25 MB.');
    offset = next;
  }
  if (offset !== end) throw Error('Malformed ZIP central directory.');
  return { entries, expandedBytes: total };
}

export const hash = async (bytes: Uint8Array) => Array.from(
  new Uint8Array(await crypto.subtle.digest('SHA-256', bytes as BufferSource)),
  value => value.toString(16).padStart(2, '0')
).join('');

export async function openLoad(bytes: Uint8Array, name: string): Promise<OpenedLoad> {
  const inspected = inspectZip(bytes);
  let entries: Record<string, Uint8Array>;
  try {
    entries = unzipSync(bytes);
  } catch {
    throw Error('This is not a readable ZIP-based Load.');
  }
  if (Object.keys(entries).length !== inspected.entries) throw Error('ZIP entry count mismatch.');
  let total = 0;
  for (const [path, value] of Object.entries(entries)) {
    if (!safePath(path)) throw Error('Unsafe path detected.');
    if (value.length > ENTRY_LIMIT) throw Error('A Load entry exceeds 10 MB.');
    total += value.length;
  }
  if (total > EXPANDED_LIMIT) throw Error('Expanded Load exceeds 25 MB.');
  if (!entries['manifest.json'] || !entries['indexes/root.json'] || !entries['scraps/scrap.json']) throw Error('Required Load records are missing.');
  const manifest = JSON.parse(utf8.decode(entries['manifest.json']));
  if (typeof manifest.entrypoint !== 'string' || !safePath(manifest.entrypoint) || !entries[manifest.entrypoint]) throw Error('Invalid Load entrypoint.');
  const index = JSON.parse(utf8.decode(entries[manifest.entrypoint]));
  const scrap = JSON.parse(utf8.decode(entries['scraps/scrap.json']));
  if (manifest.format !== 'muthurload' || manifest.version !== '0.1' || !Array.isArray(index.objects)) throw Error('Unsupported MUTHUR Load.');
  for (const object of index.objects as LoadObject[]) {
    if (!object || typeof object.path !== 'string' || !safePath(object.path) || !Number.isSafeInteger(object.bytes) || object.bytes < 0 || typeof object.sha256 !== 'string') throw Error('Invalid object record.');
    const value = entries[object.path];
    if (!value || value.length !== object.bytes || await hash(value) !== object.sha256) throw Error(`Integrity failure: ${object.path}`);
  }
  const canonical = [...index.objects]
    .sort((a: LoadObject, b: LoadObject) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0)
    .map(({ path, sha256 }: LoadObject) => ({ path, sha256 }));
  const root = await hash(encoder.encode(JSON.stringify(canonical, null, 2)));
  if (root !== index.rootHash || root !== manifest.hashing?.root) throw Error('Root hash mismatch.');
  const content = index.objects.find((object: LoadObject) => object.path.startsWith('content/') && object.mediaType.startsWith('text/'));
  return { name, manifest, index, scrap, content: content ? utf8.decode(entries[content.path]) : undefined };
}

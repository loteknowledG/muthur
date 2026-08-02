import { describe, expect, it } from 'vitest';
import { strToU8, zipSync } from 'fflate';
import { hash, inspectZip, openLoad, type LoadObject } from './load';

async function fixture(overrides: { content?: Uint8Array; archiveContent?: Uint8Array; extra?: Record<string, Uint8Array>; root?: string } = {}) {
  const content = overrides.content ?? strToU8('# Test Load\n\nVerified content.');
  const scrap = strToU8(JSON.stringify({
    provenance: { sourceUrl: 'https://example.com/source' },
    bookmark: { domain: 'example.com', url: 'https://example.com/original', title: 'Test Load' }
  }));
  const objects: LoadObject[] = [
    { path: 'content/document.md', mediaType: 'text/markdown', bytes: content.length, sha256: await hash(content) },
    { path: 'scraps/scrap.json', mediaType: 'application/json', bytes: scrap.length, sha256: await hash(scrap) }
  ];
  const canonical = [...objects].sort((a, b) => a.path < b.path ? -1 : 1).map(({ path, sha256 }) => ({ path, sha256 }));
  const rootHash = overrides.root ?? await hash(strToU8(JSON.stringify(canonical, null, 2)));
  const index = strToU8(JSON.stringify({ objects, rootHash }));
  const manifest = strToU8(JSON.stringify({ format: 'muthurload', version: '0.1', entrypoint: 'indexes/root.json', hashing: { root: rootHash } }));
  return zipSync({
    'manifest.json': manifest,
    'indexes/root.json': index,
    'scraps/scrap.json': scrap,
    'content/document.md': overrides.archiveContent ?? content,
    ...overrides.extra
  });
}

describe('MUTHUR Load validation', () => {
  it('opens a valid package and verifies its canonical root', async () => {
    const opened = await openLoad(await fixture(), 'fixture.muthur.load');
    expect(opened.name).toBe('fixture.muthur.load');
    expect(opened.content).toContain('Verified content.');
    expect(opened.index.objects).toHaveLength(2);
  });

  it('rejects path traversal before extraction', async () => {
    const bytes = await fixture({ extra: { '../escape.txt': strToU8('blocked') } });
    expect(() => inspectZip(bytes)).toThrow('Unsafe path detected.');
  });

  it('rejects a tampered object', async () => {
    const bytes = await fixture({ archiveContent: strToU8('tampered') });
    await expect(openLoad(bytes, 'tampered.load')).rejects.toThrow('Integrity failure: content/document.md');
  });

  it('rejects a mismatched canonical root', async () => {
    const bytes = await fixture({ root: '0'.repeat(64) });
    await expect(openLoad(bytes, 'bad-root.load')).rejects.toThrow('Root hash mismatch.');
  });

  it('rejects oversized central-directory metadata before decompression', () => {
    const bytes = zipSync({ 'large.txt': strToU8('small') });
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let central = -1;
    for (let offset = 0; offset <= bytes.length - 4; offset++) {
      if (view.getUint32(offset, true) === 0x02014b50) { central = offset; break; }
    }
    expect(central).toBeGreaterThanOrEqual(0);
    view.setUint32(central + 24, 10 * 1024 * 1024 + 1, true);
    expect(() => inspectZip(bytes)).toThrow('A Load entry exceeds 10 MB.');
  });
});

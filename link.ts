const DEFAULT_NAME = "shared.muthur.load";
const MAX_LINK_BYTES = 512 * 1024;

export type EmbeddedLoad = { bytes: Uint8Array; name: string };

function safeFileName(value: string | null) {
  if (!value) return DEFAULT_NAME;
  const name = value.replace(/\\/g, "/").split("/").pop()?.trim();
  if (!name || !/\.(?:muthur\.load|load)$/i.test(name)) return DEFAULT_NAME;
  return name.slice(0, 160);
}

export function parseMuthurLinkHash(hash: string): EmbeddedLoad | undefined {
  const source = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!source) return undefined;
  const params = new URLSearchParams(source);
  const encoded = params.get("load");
  if (!encoded) return undefined;
  if (!/^[A-Za-z0-9_-]+$/.test(encoded)) throw new Error("MUTHUR Link payload is not valid base64url.");
  if (Math.floor(encoded.length * 3 / 4) > MAX_LINK_BYTES) throw new Error("MUTHUR Link exceeds the embedded Load limit.");
  const padded = encoded.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(encoded.length / 4) * 4, "=");
  let binary: string;
  try { binary = atob(padded); } catch { throw new Error("MUTHUR Link payload could not be decoded."); }
  if (binary.length > MAX_LINK_BYTES) throw new Error("MUTHUR Link exceeds the embedded Load limit.");
  return { bytes: Uint8Array.from(binary, (character) => character.charCodeAt(0)), name: safeFileName(params.get("name")) };
}


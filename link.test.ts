import { describe, expect, it } from "vitest";
import { parseMuthurLinkHash } from "./link";

function base64url(bytes: Uint8Array) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

describe("embedded MUTHUR Links", () => {
  it("decodes a Load from the fragment", () => {
    const result = parseMuthurLinkHash(`#load=${base64url(Uint8Array.of(1, 2, 253, 254))}&name=terms.muthur.load`);
    expect(result?.bytes).toEqual(Uint8Array.of(1, 2, 253, 254));
    expect(result?.name).toBe("terms.muthur.load");
  });

  it("ignores fragments that do not carry a Load", () => {
    expect(parseMuthurLinkHash("#section=about")).toBeUndefined();
  });

  it("rejects malformed payloads and unsafe names", () => {
    expect(() => parseMuthurLinkHash("#load=not%20base64")).toThrow(/base64url/);
    expect(parseMuthurLinkHash(`#load=${base64url(Uint8Array.of(1))}&name=..%2Fscript.exe`)?.name).toBe("shared.muthur.load");
  });
});


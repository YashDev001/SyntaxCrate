export interface DecodedJwt {
  header: Record<string, unknown>;
  payload: Record<string, unknown>;
  signature: string;
  expiration: {
    status: "valid" | "expired" | "none";
    expTimestamp?: number;
    expDateIso?: string;
    expDateLocal?: string;
    iatDateIso?: string;
  };
}

function decodeBase64Url(segment: string): string {
  const base64 = segment.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

export function decodeJwtToken(token: string, nowSeconds?: number): DecodedJwt {
  const trimmed = token.trim();
  if (!trimmed) {
    throw new Error("Please paste a JWT token to decode.");
  }

  const parts = trimmed.split(".");
  if (parts.length !== 3) {
    throw new Error(
      "Invalid JWT format. A standard JWT must have 3 dot-separated parts: header.payload.signature."
    );
  }

  const [headerPart, payloadPart, signaturePart] = parts;
  if (!headerPart || !payloadPart) {
    throw new Error("JWT header or payload segment is empty.");
  }

  let header: Record<string, unknown>;
  let payload: Record<string, unknown>;

  try {
    header = JSON.parse(decodeBase64Url(headerPart));
  } catch {
    throw new Error("Failed to decode JWT header. Ensure it is valid Base64Url-encoded JSON.");
  }

  try {
    payload = JSON.parse(decodeBase64Url(payloadPart));
  } catch {
    throw new Error("Failed to decode JWT payload. Ensure it is valid Base64Url-encoded JSON.");
  }

  const exp = typeof payload.exp === "number" ? payload.exp : undefined;
  const iat = typeof payload.iat === "number" ? payload.iat : undefined;

  let status: "valid" | "expired" | "none" = "none";
  if (exp !== undefined && nowSeconds !== undefined) {
    status = exp < nowSeconds ? "expired" : "valid";
  }

  return {
    header,
    payload,
    signature: signaturePart,
    expiration: {
      status,
      expTimestamp: exp,
      expDateIso: exp !== undefined ? new Date(exp * 1000).toISOString() : undefined,
      expDateLocal: exp !== undefined ? new Date(exp * 1000).toLocaleString() : undefined,
      iatDateIso: iat !== undefined ? new Date(iat * 1000).toISOString() : undefined,
    },
  };
}

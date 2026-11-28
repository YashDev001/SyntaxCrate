export function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export async function computeShaHashes(input: string): Promise<Record<string, string>> {
  const data = new TextEncoder().encode(input);
  const algorithms = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"] as const;
  const entries = await Promise.all(
    algorithms.map(async (alg) => {
      const digest = await crypto.subtle.digest(alg, data);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      return [alg, hex] as const;
    })
  );
  return Object.fromEntries(entries);
}

export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export function generateSecurePassword(options: PasswordOptions): string {
  const charSets: string[] = [];
  if (options.uppercase) charSets.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (options.lowercase) charSets.push("abcdefghijklmnopqrstuvwxyz");
  if (options.numbers) charSets.push("0123456789");
  if (options.symbols) charSets.push("!@#$%^&*()-_=+[]{}|;:,.<>?");

  if (charSets.length === 0) {
    throw new Error("Select at least one character type.");
  }

  const pool = charSets.join("");
  const length = Math.max(4, Math.min(128, options.length));
  const result: string[] = [];

  // Ensure at least one char from each selected set
  for (const set of charSets) {
    if (result.length < length) {
      result.push(set[randomInt(set.length)]);
    }
  }

  while (result.length < length) {
    result.push(pool[randomInt(pool.length)]);
  }

  // Fisher-Yates shuffle
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.join("");
}

function randomInt(max: number): number {
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  let value: number;
  do {
    crypto.getRandomValues(array);
    value = array[0];
  } while (value >= limit);
  return value % max;
}

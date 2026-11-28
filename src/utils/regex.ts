export interface RegexMatchItem {
  index: number;
  length: number;
  match: string;
  groups: string[];
  namedGroups?: Record<string, string>;
}

export interface RegexExecutionResult {
  matches: RegexMatchItem[];
  truncated: boolean;
  error?: string;
}

const MAX_TEST_STRING_LENGTH = 50_000;
const MAX_PATTERN_LENGTH = 500;
const MAX_MATCHES = 500;
const MAX_EXECUTION_MS = 150;

/**
 * Heuristic check for nested quantifiers that commonly trigger catastrophic backtracking (ReDoS).
 */
function hasPotentiallyUnsafeBacktracking(pattern: string): boolean {
  // Detects patterns like (a+)+, (a*)*, (a+)*, ([a-z]+)+
  return /\([^)]*[+*][^)]*\)\s*[+*{]/.test(pattern);
}

export function executeRegexSafely(
  pattern: string,
  flags: string,
  testString: string
): RegexExecutionResult {
  if (!pattern) {
    return { matches: [], truncated: false };
  }

  if (pattern.length > MAX_PATTERN_LENGTH) {
    return {
      matches: [],
      truncated: false,
      error: `Pattern exceeds ${MAX_PATTERN_LENGTH} characters.`,
    };
  }

  if (testString.length > MAX_TEST_STRING_LENGTH) {
    return {
      matches: [],
      truncated: false,
      error: `Test string exceeds ${MAX_TEST_STRING_LENGTH.toLocaleString()} characters.`,
    };
  }

  if (hasPotentiallyUnsafeBacktracking(pattern)) {
    return {
      matches: [],
      truncated: false,
      error:
        "Potentially unsafe nested quantifier detected (e.g. (a+)+). Simplify the pattern to prevent browser freezes.",
    };
  }

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (err) {
    return {
      matches: [],
      truncated: false,
      error: err instanceof Error ? err.message : "Invalid regular expression.",
    };
  }

  const matches: RegexMatchItem[] = [];
  let truncated = false;
  const startTime = performance.now();

  if (!flags.includes("g")) {
    const m = regex.exec(testString);
    if (m) {
      matches.push({
        index: m.index,
        length: m[0].length,
        match: m[0],
        groups: m.slice(1).map((g) => g ?? ""),
        namedGroups: m.groups ? { ...m.groups } : undefined,
      });
    }
    return { matches, truncated };
  }

  let m: RegExpExecArray | null;
  while ((m = regex.exec(testString)) !== null) {
    matches.push({
      index: m.index,
      length: m[0].length,
      match: m[0],
      groups: m.slice(1).map((g) => g ?? ""),
      namedGroups: m.groups ? { ...m.groups } : undefined,
    });

    // Guard against zero-length infinite loops
    if (m[0].length === 0) {
      regex.lastIndex += 1;
    }

    if (matches.length >= MAX_MATCHES) {
      truncated = true;
      break;
    }

    if (performance.now() - startTime > MAX_EXECUTION_MS) {
      return {
        matches,
        truncated: true,
        error: `Execution stopped after ${MAX_EXECUTION_MS}ms to keep the browser responsive.`,
      };
    }
  }

  return { matches, truncated };
}

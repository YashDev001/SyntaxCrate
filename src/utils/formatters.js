// UTF-8 safe Base64 encode/decode
export function encodeBase64Utf8(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}
export function decodeBase64Utf8(base64) {
    const cleaned = base64.trim().replace(/\s+/g, "").replace(/-/g, "+").replace(/_/g, "/");
    if (!cleaned)
        return "";
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned) || cleaned.length % 4 === 1) {
        throw new Error("Invalid Base64 string. Check characters and padding.");
    }
    const padded = cleaned.padEnd(cleaned.length + ((4 - (cleaned.length % 4)) % 4), "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}
// HTML Entity Encoder / Decoder
const HTML_ENCODE_MAP = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
};
const HTML_DECODE_MAP = {
    "&amp;": "&",
    "&lt;": "<",
    "&gt;": ">",
    "&quot;": '"',
    "&#39;": "'",
    "&#x27;": "'",
    "&apos;": "'",
    "&nbsp;": " ",
};
export function encodeHtmlEntities(input) {
    return input.replace(/[&<>"']/g, (ch) => HTML_ENCODE_MAP[ch] ?? ch);
}
export function decodeHtmlEntities(input) {
    return input
        .replace(/&(amp|lt|gt|quot|apos|nbsp|#39|#x27);/gi, (entity) => {
        const lower = entity.toLowerCase();
        return HTML_DECODE_MAP[lower] ?? entity;
    })
        .replace(/&#(\d+);/g, (_, dec) => {
        const code = Number(dec);
        return Number.isFinite(code) && code >= 0 && code <= 0x10ffff
            ? String.fromCodePoint(code)
            : _;
    })
        .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
        const code = parseInt(hex, 16);
        return Number.isFinite(code) && code >= 0 && code <= 0x10ffff
            ? String.fromCodePoint(code)
            : _;
    });
}
// HTML Formatter / Minifier
const VOID_HTML_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
]);
export function formatHtml(html, indentSize = 2) {
    const trimmed = html.trim();
    if (!trimmed)
        return "";
    const indent = " ".repeat(indentSize);
    const tokens = trimmed.replace(/>\s+</g, "><").split(/(<[^>]+>)/g).filter(Boolean);
    let level = 0;
    const lines = [];
    for (const token of tokens) {
        const t = token.trim();
        if (!t)
            continue;
        if (t.startsWith("</")) {
            level = Math.max(0, level - 1);
            lines.push(`${indent.repeat(level)}${t}`);
        }
        else if (t.startsWith("<")) {
            const tagMatch = /^<([a-zA-Z0-9-]+)/.exec(t);
            const tagName = tagMatch?.[1]?.toLowerCase() ?? "";
            const isSelfClosing = t.endsWith("/>") || t.startsWith("<!") || t.startsWith("<?") || VOID_HTML_TAGS.has(tagName);
            lines.push(`${indent.repeat(level)}${t}`);
            if (!isSelfClosing) {
                level += 1;
            }
        }
        else {
            lines.push(`${indent.repeat(level)}${t}`);
        }
    }
    return lines.join("\n");
}
export function minifyHtml(html) {
    return html
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/\s+/g, " ")
        .replace(/>\s+</g, "><")
        .trim();
}
// CSS Minifier / Formatter
export function minifyCss(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, "")
        .replace(/\s+/g, " ")
        .replace(/\s*([{}:;,>~+])\s*/g, "$1")
        .replace(/;}/g, "}")
        .trim();
}
export function formatCss(css) {
    const minified = minifyCss(css);
    if (!minified)
        return "";
    return minified
        .replace(/\{/g, " {\n  ")
        .replace(/;/g, ";\n  ")
        .replace(/\s*\}/g, "\n}\n")
        .replace(/\n\s*\n/g, "\n")
        .trim();
}
// JS Minifier (string-aware comment & whitespace stripper)
export function minifyJs(code) {
    let out = "";
    let i = 0;
    const len = code.length;
    let inSingle = false;
    let inDouble = false;
    let inTemplate = false;
    let inLineComment = false;
    let inBlockComment = false;
    while (i < len) {
        const ch = code[i];
        const next = code[i + 1];
        if (inLineComment) {
            if (ch === "\n") {
                inLineComment = false;
                out += "\n";
            }
            i++;
            continue;
        }
        if (inBlockComment) {
            if (ch === "*" && next === "/") {
                inBlockComment = false;
                i += 2;
            }
            else {
                i++;
            }
            continue;
        }
        if (inSingle || inDouble || inTemplate) {
            out += ch;
            if (ch === "\\" && i + 1 < len) {
                out += next;
                i += 2;
                continue;
            }
            if (inSingle && ch === "'")
                inSingle = false;
            else if (inDouble && ch === '"')
                inDouble = false;
            else if (inTemplate && ch === "`")
                inTemplate = false;
            i++;
            continue;
        }
        if (ch === "/" && next === "/") {
            inLineComment = true;
            i += 2;
            continue;
        }
        if (ch === "/" && next === "*") {
            inBlockComment = true;
            i += 2;
            continue;
        }
        if (ch === "'")
            inSingle = true;
        else if (ch === '"')
            inDouble = true;
        else if (ch === "`")
            inTemplate = true;
        if (/\s/.test(ch)) {
            const prev = out[out.length - 1] ?? "";
            let j = i + 1;
            while (j < len && /\s/.test(code[j]))
                j++;
            const upcoming = code[j] ?? "";
            const needsSpace = /[a-zA-Z0-9_$]/.test(prev) && /[a-zA-Z0-9_$]/.test(upcoming);
            if (needsSpace)
                out += " ";
            i = j;
            continue;
        }
        out += ch;
        i++;
    }
    return out.trim();
}
// XML Formatter & Validator
export function validateXml(xml) {
    if (typeof DOMParser === "undefined")
        return null;
    const parser = new DOMParser();
    const doc = parser.parseFromString(xml, "application/xml");
    const parserError = doc.querySelector("parsererror");
    if (parserError) {
        return parserError.textContent?.trim() || "Invalid XML syntax.";
    }
    return null;
}
export function formatXml(xml, indentSize = 2) {
    const trimmed = xml.trim();
    if (!trimmed)
        return "";
    const err = validateXml(trimmed);
    if (err) {
        throw new Error(err);
    }
    const indent = " ".repeat(indentSize);
    const formatted = trimmed.replace(/>\s*</g, ">\n<");
    const lines = formatted.split("\n");
    let level = 0;
    const result = [];
    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line)
            continue;
        if (line.startsWith("</")) {
            level = Math.max(0, level - 1);
            result.push(`${indent.repeat(level)}${line}`);
        }
        else if (line.startsWith("<") &&
            !line.startsWith("<?") &&
            !line.startsWith("<!") &&
            !line.endsWith("/>") &&
            !line.includes("</")) {
            result.push(`${indent.repeat(level)}${line}`);
            level += 1;
        }
        else {
            result.push(`${indent.repeat(level)}${line}`);
        }
    }
    return result.join("\n");
}
export function minifyXml(xml) {
    const trimmed = xml.trim();
    if (!trimmed)
        return "";
    const err = validateXml(trimmed);
    if (err) {
        throw new Error(err);
    }
    return trimmed
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/>\s+</g, "><")
        .trim();
}
// SQL Formatter (preserves quoted strings)
const SQL_NEWLINE_KEYWORDS = [
    "SELECT",
    "FROM",
    "WHERE",
    "LEFT JOIN",
    "RIGHT JOIN",
    "INNER JOIN",
    "OUTER JOIN",
    "FULL JOIN",
    "JOIN",
    "GROUP BY",
    "ORDER BY",
    "HAVING",
    "LIMIT",
    "OFFSET",
    "INSERT INTO",
    "VALUES",
    "UPDATE",
    "SET",
    "DELETE FROM",
    "UNION ALL",
    "UNION",
];
const SQL_UPPER_KEYWORDS = new Set([
    "SELECT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "IS", "NULL",
    "AS", "ON", "JOIN", "LEFT", "RIGHT", "INNER", "OUTER", "FULL",
    "GROUP", "BY", "ORDER", "ASC", "DESC", "HAVING", "LIMIT", "OFFSET",
    "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE",
    "TABLE", "DROP", "ALTER", "UNION", "ALL", "DISTINCT", "CASE", "WHEN",
    "THEN", "ELSE", "END", "LIKE", "BETWEEN", "EXISTS",
]);
export function formatSql(sql) {
    const trimmed = sql.trim();
    if (!trimmed)
        return "";
    const strings = [];
    const masked = trimmed.replace(/'(?:''|[^'])*'|"(?:""|[^"])*"/g, (match) => {
        const idx = strings.push(match) - 1;
        return `__SQL_STR_${idx}__`;
    });
    let normalized = masked.replace(/\s+/g, " ").trim();
    normalized = normalized.replace(/\b([a-zA-Z]+)\b/g, (word) => SQL_UPPER_KEYWORDS.has(word.toUpperCase()) ? word.toUpperCase() : word);
    for (const kw of SQL_NEWLINE_KEYWORDS) {
        const re = new RegExp(`\\s+\\b(${kw})\\b`, "g");
        normalized = normalized.replace(re, `\n$1`);
    }
    normalized = normalized.replace(/\s+\b(AND|OR)\b/g, "\n  $1");
    return normalized.replace(/__SQL_STR_(\d+)__/g, (_, idx) => strings[Number(idx)] ?? "");
}
// JSON to CSV Converter
export function jsonToCsv(jsonInput) {
    const trimmed = jsonInput.trim();
    if (!trimmed) {
        throw new Error("Please enter a JSON array of objects.");
    }
    const parsed = JSON.parse(trimmed);
    if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("Input must be a non-empty JSON array of objects.");
    }
    const rows = parsed.map((item) => {
        if (typeof item !== "object" || item === null || Array.isArray(item)) {
            throw new Error("Every element in the JSON array must be an object.");
        }
        return item;
    });
    const headerSet = new Set();
    for (const row of rows) {
        for (const key of Object.keys(row)) {
            headerSet.add(key);
        }
    }
    const headers = Array.from(headerSet);
    const escapeCell = (value) => {
        if (value === null || value === undefined)
            return "";
        const raw = typeof value === "object" ? JSON.stringify(value) : String(value);
        if (/[",\n\r]/.test(raw)) {
            return `"${raw.replace(/"/g, '""')}"`;
        }
        return raw;
    };
    const lines = [
        headers.map(escapeCell).join(","),
        ...rows.map((row) => headers.map((h) => escapeCell(row[h])).join(",")),
    ];
    return lines.join("\n");
}
export function hexToRgb(hex) {
    const cleaned = hex.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
        const r = parseInt(cleaned[0] + cleaned[0], 16);
        const g = parseInt(cleaned[1] + cleaned[1], 16);
        const b = parseInt(cleaned[2] + cleaned[2], 16);
        return { r, g, b };
    }
    if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
        const r = parseInt(cleaned.slice(0, 2), 16);
        const g = parseInt(cleaned.slice(2, 4), 16);
        const b = parseInt(cleaned.slice(4, 6), 16);
        return { r, g, b };
    }
    return null;
}
export function rgbToHex({ r, g, b }) {
    const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
    return ("#" +
        [clamp(r), clamp(g), clamp(b)]
            .map((c) => c.toString(16).padStart(2, "0"))
            .join("")
            .toUpperCase());
}
export function rgbToHsl({ r, g, b }) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    let h = 0;
    let s = 0;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case rn:
                h = (gn - bn) / d + (gn < bn ? 6 : 0);
                break;
            case gn:
                h = (bn - rn) / d + 2;
                break;
            case bn:
                h = (rn - gn) / d + 4;
                break;
        }
        h /= 6;
    }
    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100),
    };
}
export function hslToRgb({ h, s, l }) {
    const hn = (((h % 360) + 360) % 360) / 360;
    const sn = Math.max(0, Math.min(100, s)) / 100;
    const ln = Math.max(0, Math.min(100, l)) / 100;
    if (sn === 0) {
        const v = Math.round(ln * 255);
        return { r: v, g: v, b: v };
    }
    const hue2rgb = (p, q, t) => {
        let tt = t;
        if (tt < 0)
            tt += 1;
        if (tt > 1)
            tt -= 1;
        if (tt < 1 / 6)
            return p + (q - p) * 6 * tt;
        if (tt < 1 / 2)
            return q;
        if (tt < 2 / 3)
            return p + (q - p) * (2 / 3 - tt) * 6;
        return p;
    };
    const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
    const p = 2 * ln - q;
    return {
        r: Math.round(hue2rgb(p, q, hn + 1 / 3) * 255),
        g: Math.round(hue2rgb(p, q, hn) * 255),
        b: Math.round(hue2rgb(p, q, hn - 1 / 3) * 255),
    };
}
// Safe Markdown to HTML (escapes raw HTML first to prevent XSS)
export function renderMarkdownToSafeHtml(markdown) {
    const escaped = encodeHtmlEntities(markdown);
    // Extract fenced code blocks first
    const codeBlocks = [];
    let text = escaped.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
        const idx = codeBlocks.push(`<pre class="md-pre"><code class="language-${lang || "text"}">${code.trimEnd()}</code></pre>`) - 1;
        return `__MD_CODE_${idx}__`;
    });
    const lines = text.split("\n");
    const htmlLines = [];
    let inList = false;
    const formatInline = (line) => line
        .replace(/`([^`]+)`/g, '<code class="md-inline-code">$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>")
        .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) {
            if (inList) {
                htmlLines.push("</ul>");
                inList = false;
            }
            continue;
        }
        if (/^__MD_CODE_\d+__$/.test(trimmed)) {
            if (inList) {
                htmlLines.push("</ul>");
                inList = false;
            }
            htmlLines.push(trimmed);
            continue;
        }
        const headingMatch = /^(#{1,6})\s+(.*)$/.exec(trimmed);
        if (headingMatch) {
            if (inList) {
                htmlLines.push("</ul>");
                inList = false;
            }
            const level = headingMatch[1].length;
            htmlLines.push(`<h${level}>${formatInline(headingMatch[2])}</h${level}>`);
            continue;
        }
        if (trimmed.startsWith("&gt; ")) {
            if (inList) {
                htmlLines.push("</ul>");
                inList = false;
            }
            htmlLines.push(`<blockquote>${formatInline(trimmed.slice(5))}</blockquote>`);
            continue;
        }
        if (/^[-*]\s+/.test(trimmed)) {
            if (!inList) {
                htmlLines.push("<ul>");
                inList = true;
            }
            htmlLines.push(`<li>${formatInline(trimmed.replace(/^[-*]\s+/, ""))}</li>`);
            continue;
        }
        if (inList) {
            htmlLines.push("</ul>");
            inList = false;
        }
        htmlLines.push(`<p>${formatInline(trimmed)}</p>`);
    }
    if (inList)
        htmlLines.push("</ul>");
    text = htmlLines.join("\n");
    return text.replace(/__MD_CODE_(\d+)__/g, (_, idx) => codeBlocks[Number(idx)] ?? "");
}

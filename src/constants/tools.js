export const TOOL_CATEGORIES = [
    {
        id: "json-tools",
        name: "JSON Tools",
        description: "Format, minify, validate, and convert JSON payloads.",
        iconName: "braces",
    },
    {
        id: "encoders-decoders",
        name: "Encoders & Decoders",
        description: "Decode JWTs and encode/decode Base64, URLs, and HTML entities.",
        iconName: "lock",
    },
    {
        id: "text-tools",
        name: "Text Tools",
        description: "Count words, preview Markdown, and format markup or stylesheets.",
        iconName: "fileText",
    },
    {
        id: "developer-utilities",
        name: "Developer Utilities",
        description: "Generate UUIDs, hashes, passwords, colors, timestamps, and SQL.",
        iconName: "wrench",
    },
    {
        id: "testing-tools",
        name: "Testing Tools",
        description: "Test and debug regular expressions with live match highlighting.",
        iconName: "flask",
    },
];
export const TOOLS = [
    // Core 4 Tools
    {
        slug: "json-formatter",
        name: "JSON Formatter",
        shortDescription: "Format, minify, validate, and download JSON data with instant syntax error detection.",
        seoDescription: "Free online JSON Formatter and Validator. Pretty-print, minify, validate syntax errors, and download JSON files directly in your browser.",
        category: "json-tools",
        keywords: ["json formatter", "json validator", "json beautifier", "json minify", "pretty print json"],
        iconName: "braces",
        isPopular: true,
        howToUse: [
            "Paste or type your raw JSON string into the input editor, or click Sample JSON to load an example.",
            "Choose your preferred indentation (2 spaces, 4 spaces, or tab) and click Format JSON.",
            "Click Minify JSON to strip all unnecessary whitespace for compact payloads.",
            "Copy the formatted output or download it as a .json file.",
        ],
        example: {
            title: "Formatting compact API response",
            input: '{"name":"SyntaxCrate","version":1,"features":["fast","secure"]}',
            output: '{\n  "name": "SyntaxCrate",\n  "version": 1,\n  "features": [\n    "fast",\n    "secure"\n  ]\n}',
        },
        faqs: [
            {
                question: "Does the JSON Formatter upload my JSON to a server?",
                answer: "No. Parsing and formatting happen locally in your browser via native JSON.parse and JSON.stringify.",
            },
            {
                question: "Why does my JSON show a syntax error?",
                answer: "Common issues include trailing commas, single-quoted keys or strings, unquoted property names, or missing brackets.",
            },
        ],
        relatedSlugs: ["json-to-csv", "xml-formatter", "base64-converter"],
    },
    {
        slug: "jwt-decoder",
        name: "JWT Decoder",
        shortDescription: "Inspect JWT headers, payload claims, and expiration status locally in your browser.",
        seoDescription: "Free online JWT Decoder. Decode JSON Web Token headers, payloads, and expiration timestamps safely in your browser without exposing secrets.",
        category: "encoders-decoders",
        keywords: ["jwt decoder", "json web token", "jwt parser", "decode jwt", "jwt claims"],
        iconName: "key",
        isPopular: true,
        howToUse: [
            "Paste a three-part JWT (header.payload.signature) into the token input field.",
            "Inspect the decoded JSON header (algorithm and token type) and payload claims.",
            "Check the expiration badge to see whether the exp claim is active, expired, or not present.",
            "Copy the decoded header or payload JSON with one click.",
        ],
        example: {
            title: "Inspecting a standard Bearer JWT",
            input: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkRldlRvb2xraXQiLCJpYXQiOjE1MTYyMzkwMjJ9.signature",
            output: 'Header: { "alg": "HS256", "typ": "JWT" }\nPayload: { "sub": "1234567890", "name": "SyntaxCrate", "iat": 1516239022 }',
            note: "Decoding a JWT only reads Base64Url data; it does not verify the cryptographic signature.",
        },
        faqs: [
            {
                question: "Does decoding a JWT verify its signature?",
                answer: "No. Decoding only reads the Base64Url-encoded header and payload. Signature verification requires the issuer's secret or public key and must be done on your backend.",
            },
            {
                question: "Is it safe to paste a JWT here?",
                answer: "All decoding happens locally in your browser and nothing is transmitted over the network. Still, avoid sharing production tokens publicly.",
            },
        ],
        relatedSlugs: ["base64-converter", "timestamp-converter", "json-formatter"],
    },
    {
        slug: "base64-converter",
        name: "Base64 Converter",
        shortDescription: "Encode text to Base64 or decode Base64 strings with full UTF-8 support.",
        seoDescription: "Free online Base64 Encoder and Decoder with full UTF-8 support. Convert text to Base64 or decode Base64 strings instantly in your browser.",
        category: "encoders-decoders",
        keywords: ["base64 encode", "base64 decode", "base64 converter", "utf8 base64"],
        iconName: "binary",
        isPopular: true,
        howToUse: [
            "Select Encode or Decode mode (or use Swap to reverse input and output).",
            "Enter plain text or a Base64 string into the input box.",
            "Click Convert or view the live UTF-8-safe output.",
            "Copy the result or clear both fields to start over.",
        ],
        example: {
            title: "Encoding UTF-8 text to Base64",
            input: "Hello, SyntaxCrate! 🚀",
            output: "SGVsbG8sIERldlRvb2xraXQhIPCfmIA=",
        },
        faqs: [
            {
                question: "Does this Base64 tool support Unicode and emojis?",
                answer: "Yes. It uses TextEncoder and TextDecoder with UTF-8 byte arrays so multi-byte characters and emojis encode and decode accurately.",
            },
            {
                question: "Why do I get an invalid Base64 error?",
                answer: "Base64 strings must use valid A–Z, a–z, 0–9, +, / (or URL-safe - and _) characters and proper padding.",
            },
        ],
        relatedSlugs: ["url-encoder-decoder", "jwt-decoder", "html-entity-encoder"],
    },
    {
        slug: "regex-tester",
        name: "Regex Tester",
        shortDescription: "Test JavaScript regular expressions with live match highlighting, flags, and capture groups.",
        seoDescription: "Free online Regex Tester and Debugger. Test regular expressions with g, i, m, s flags, live match highlighting, capture groups, and built-in safety guards.",
        category: "testing-tools",
        keywords: ["regex tester", "regular expression", "regex debugger", "regex match", "js regex"],
        iconName: "regex",
        isPopular: true,
        howToUse: [
            "Enter your regular expression pattern (without surrounding slashes) or pick a built-in example.",
            "Toggle flags such as g (global), i (case-insensitive), m (multiline), and s (dotAll).",
            "Paste your test string to see highlighted matches, match counts, and captured groups.",
        ],
        example: {
            title: "Matching email addresses",
            input: "Pattern: ([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}) | Flags: g",
            output: "Matches: 1 found — Group 1: dev, Group 2: example.com",
        },
        faqs: [
            {
                question: "How does SyntaxCrate prevent browser freezes on complex regexes?",
                answer: "The tester enforces input size limits, match iteration caps, and execution time guards so catastrophic backtracking patterns cannot hang your tab.",
            },
            {
                question: "Which regex flavor is used?",
                answer: "It uses your browser's native ECMAScript (JavaScript) RegExp engine.",
            },
        ],
        relatedSlugs: ["json-formatter", "word-counter", "url-encoder-decoder"],
    },
    // Additional 15 Tools
    {
        slug: "url-encoder-decoder",
        name: "URL Encoder / Decoder",
        shortDescription: "Encode or decode URL components and query parameters safely.",
        seoDescription: "Free online URL Encoder and Decoder. Safely encode or decode query strings and URIs using encodeURIComponent in your browser.",
        category: "encoders-decoders",
        keywords: ["url encoder", "url decoder", "percent encoding", "encodeuricomponent"],
        iconName: "link",
        isPopular: true,
        howToUse: [
            "Choose Encode or Decode mode.",
            "Paste a URL, query parameter, or percent-encoded string.",
            "Copy the encoded or decoded result.",
        ],
        example: {
            title: "Encoding a query parameter",
            input: "https://example.com/search?q=next js & react",
            output: "https%3A%2F%2Fexample.com%2Fsearch%3Fq%3Dnext%20js%20%26%20react",
        },
        faqs: [
            {
                question: "What is the difference between encodeURI and encodeURIComponent?",
                answer: "encodeURIComponent encodes reserved characters like /, ?, &, and =, making it ideal for query parameter values.",
            },
        ],
        relatedSlugs: ["base64-converter", "html-entity-encoder", "jwt-decoder"],
    },
    {
        slug: "html-formatter",
        name: "HTML Formatter",
        shortDescription: "Beautify or minify HTML markup with clean indentation.",
        seoDescription: "Free online HTML Formatter and Minifier. Indent messy HTML markup or minify HTML for production in your browser.",
        category: "text-tools",
        keywords: ["html formatter", "html beautifier", "pretty print html", "html minify"],
        iconName: "code",
        howToUse: [
            "Paste your HTML snippet into the input editor.",
            "Click Format HTML for clean indentation or Minify HTML to compress whitespace.",
            "Copy or download the resulting HTML.",
        ],
        example: {
            title: "Formatting nested HTML",
            input: '<div class="card"><h2>Title</h2><p>Hello</p></div>',
            output: '<div class="card">\n  <h2>Title</h2>\n  <p>Hello</p>\n</div>',
        },
        faqs: [
            {
                question: "Does it preserve inline tags?",
                answer: "Yes, standard block and nested elements are indented cleanly while keeping content intact.",
            },
        ],
        relatedSlugs: ["xml-formatter", "css-minifier", "html-entity-encoder"],
    },
    {
        slug: "css-minifier",
        name: "CSS Minifier",
        shortDescription: "Compress CSS stylesheets by removing comments and redundant whitespace.",
        seoDescription: "Free online CSS Minifier and Formatter. Reduce CSS file size by stripping comments, newlines, and extra spaces in your browser.",
        category: "text-tools",
        keywords: ["css minifier", "minify css", "compress css", "css optimizer"],
        iconName: "palette",
        howToUse: [
            "Paste your CSS code into the input editor.",
            "Click Minify CSS to strip comments and whitespace, or Format CSS to expand it.",
            "View the size savings percentage and copy the output.",
        ],
        example: {
            title: "Minifying a button rule",
            input: ".btn {\n  color: #fff;\n  padding: 8px 16px;\n}",
            output: ".btn{color:#fff;padding:8px 16px}",
        },
        faqs: [
            {
                question: "How much size does CSS minification save?",
                answer: "Depending on comments and formatting, minification typically reduces stylesheet size by 15% to 40%.",
            },
        ],
        relatedSlugs: ["js-minifier", "html-formatter", "color-converter"],
    },
    {
        slug: "js-minifier",
        name: "JavaScript Minifier",
        shortDescription: "Strip comments and unnecessary whitespace from JavaScript snippets.",
        seoDescription: "Free online JavaScript Minifier. Remove comments and extra whitespace from JS code safely in your browser.",
        category: "text-tools",
        keywords: ["javascript minifier", "js minify", "compress js", "minify javascript"],
        iconName: "terminal",
        howToUse: [
            "Paste your JavaScript code into the input editor.",
            "Click Minify JS to remove comments and collapse whitespace while preserving string literals.",
            "Copy or download the minified script.",
        ],
        example: {
            title: "Minifying a helper function",
            input: "// Add two numbers\nfunction add(a, b) {\n  return a + b;\n}",
            output: "function add(a,b){return a+b;}",
        },
        faqs: [
            {
                question: "Are string literals and template strings preserved?",
                answer: "Yes, the tokenizer preserves single-quoted, double-quoted, and template strings while stripping comments and redundant whitespace.",
            },
        ],
        relatedSlugs: ["css-minifier", "json-formatter", "html-formatter"],
    },
    {
        slug: "xml-formatter",
        name: "XML Formatter",
        shortDescription: "Pretty-print, minify, and validate XML documents.",
        seoDescription: "Free online XML Formatter and Validator. Format XML with indentation, minify XML, and check for well-formed tags in your browser.",
        category: "json-tools",
        keywords: ["xml formatter", "xml beautifier", "xml validator", "pretty print xml"],
        iconName: "code2",
        howToUse: [
            "Paste your XML document into the input editor.",
            "Click Format XML to indent tags or Minify XML to compress.",
            "Validation errors are shown if the XML is malformed.",
        ],
        example: {
            title: "Formatting an XML config",
            input: "<config><app>SyntaxCrate</app><port>3000</port></config>",
            output: "<config>\n  <app>SyntaxCrate</app>\n  <port>3000</port>\n</config>",
        },
        faqs: [
            {
                question: "How is XML validated?",
                answer: "It uses the browser's native DOMParser with application/xml to detect unclosed tags or syntax errors.",
            },
        ],
        relatedSlugs: ["json-formatter", "html-formatter", "json-to-csv"],
    },
    {
        slug: "uuid-generator",
        name: "UUID Generator",
        shortDescription: "Generate cryptographically random UUID v4 identifiers in bulk.",
        seoDescription: "Free online UUID v4 Generator. Generate single or bulk cryptographically random UUIDs using crypto.randomUUID() in your browser.",
        category: "developer-utilities",
        keywords: ["uuid generator", "guid generator", "uuid v4", "random uuid"],
        iconName: "fingerprint",
        isPopular: true,
        isRecent: true,
        howToUse: [
            "Choose how many UUIDs to generate (1 to 100) and toggle uppercase or hyphens.",
            "Click Generate UUIDs.",
            "Copy all generated UUIDs or download them as a text file.",
        ],
        example: {
            title: "Standard UUID v4",
            input: "Count: 1 | Lowercase | With hyphens",
            output: "550e8400-e29b-41d4-a716-446655440000",
        },
        faqs: [
            {
                question: "Are these UUIDs cryptographically random?",
                answer: "Yes. They are generated using the Web Crypto API's crypto.randomUUID() when available, with crypto.getRandomValues fallback.",
            },
        ],
        relatedSlugs: ["password-generator", "hash-generator", "timestamp-converter"],
    },
    {
        slug: "hash-generator",
        name: "Hash Generator",
        shortDescription: "Compute SHA-1, SHA-256, SHA-384, and SHA-512 hashes via Web Crypto.",
        seoDescription: "Free online Hash Generator. Compute SHA-1, SHA-256, SHA-384, and SHA-512 cryptographic digests locally using Web Crypto API.",
        category: "developer-utilities",
        keywords: ["hash generator", "sha256 generator", "sha512", "sha1", "web crypto hash"],
        iconName: "hash",
        isRecent: true,
        howToUse: [
            "Type or paste any text into the input box.",
            "All SHA digests (SHA-1, SHA-256, SHA-384, SHA-512) are computed automatically.",
            "Click Copy next to any digest to copy the hex string.",
        ],
        example: {
            title: "SHA-256 of 'SyntaxCrate'",
            input: "SyntaxCrate",
            output: "SHA-256 hex digest computed via SubtleCrypto.digest",
        },
        faqs: [
            {
                question: "Why are hashes computed with Web Crypto?",
                answer: "The browser's built-in SubtleCrypto API computes standard FIPS-compliant SHA hashes natively without external libraries.",
            },
        ],
        relatedSlugs: ["uuid-generator", "password-generator", "base64-converter"],
    },
    {
        slug: "timestamp-converter",
        name: "Timestamp Converter",
        shortDescription: "Convert Unix timestamps (seconds & ms) to UTC, ISO 8601, and local dates.",
        seoDescription: "Free online Unix Timestamp Converter. Convert epoch seconds or milliseconds to human-readable UTC, ISO 8601, and local date strings.",
        category: "developer-utilities",
        keywords: ["timestamp converter", "unix timestamp", "epoch converter", "iso 8601"],
        iconName: "clock",
        isRecent: true,
        howToUse: [
            "Enter a Unix timestamp in seconds or milliseconds, or click Use Current Time.",
            "Alternatively, pick a date/time string to convert back to Unix epoch.",
            "Copy the UTC, ISO 8601, or local time output.",
        ],
        example: {
            title: "Converting Unix epoch 1700000000",
            input: "1700000000",
            output: "2023-11-14T22:13:20.000Z",
        },
        faqs: [
            {
                question: "How does it tell seconds from milliseconds?",
                answer: "Timestamps with 12 or more digits are treated as milliseconds; shorter values are treated as seconds (with a manual toggle available).",
            },
        ],
        relatedSlugs: ["jwt-decoder", "uuid-generator", "json-formatter"],
    },
    {
        slug: "word-counter",
        name: "Word Counter",
        shortDescription: "Count words, characters, sentences, paragraphs, and estimated reading time.",
        seoDescription: "Free online Word Counter and Character Counter. Analyze words, characters, lines, sentences, paragraphs, and reading time instantly.",
        category: "text-tools",
        keywords: ["word counter", "character counter", "reading time", "text analyzer"],
        iconName: "alignLeft",
        howToUse: [
            "Paste or type your text into the editor.",
            "View live statistics for words, characters (with and without spaces), sentences, paragraphs, and reading time.",
        ],
        example: {
            title: "Analyzing a short paragraph",
            input: "SyntaxCrate makes formatting and debugging fast.",
            output: "6 words · 47 characters · 1 sentence",
        },
        faqs: [
            {
                question: "How is reading time calculated?",
                answer: "Reading time is estimated at an average adult reading speed of 200 words per minute.",
            },
        ],
        relatedSlugs: ["markdown-previewer", "regex-tester", "json-formatter"],
    },
    {
        slug: "markdown-previewer",
        name: "Markdown Previewer",
        shortDescription: "Write Markdown and preview rendered HTML side-by-side in real time.",
        seoDescription: "Free online Markdown Previewer and Editor. Write Markdown with live split-pane HTML preview and export HTML.",
        category: "text-tools",
        keywords: ["markdown previewer", "markdown editor", "markdown to html", "live markdown"],
        iconName: "fileText",
        howToUse: [
            "Type or paste Markdown in the left editor pane.",
            "See the formatted preview update live on the right.",
            "Copy the generated HTML or download the .md file.",
        ],
        example: {
            title: "Rendering headings and code",
            input: "# Hello SyntaxCrate\n\n- Fast\n- Clean",
            output: "Formatted heading and bulleted list in the preview pane.",
        },
        faqs: [
            {
                question: "Is the rendered HTML sanitized?",
                answer: "Yes. Raw HTML tags are escaped before Markdown formatting so untrusted snippets cannot inject scripts.",
            },
        ],
        relatedSlugs: ["word-counter", "html-formatter", "html-entity-encoder"],
    },
    {
        slug: "password-generator",
        name: "Password Generator",
        shortDescription: "Generate strong, random passwords with customizable length and character sets.",
        seoDescription: "Free online Password Generator. Create cryptographically secure random passwords with custom length and symbols locally in your browser.",
        category: "developer-utilities",
        keywords: ["password generator", "random password", "strong password", "secure password"],
        iconName: "shield",
        isRecent: true,
        howToUse: [
            "Select your desired password length (8 to 64 characters).",
            "Toggle uppercase, lowercase, numbers, and symbols.",
            "Click Generate Password and copy it to your clipboard.",
        ],
        example: {
            title: "16-character strong password",
            input: "Length: 16 | Uppercase, Lowercase, Numbers, Symbols",
            output: "k9#Vp2!xLm8@Qw4z (randomly generated via Web Crypto)",
        },
        faqs: [
            {
                question: "Are generated passwords stored anywhere?",
                answer: "Never. Passwords are generated in memory using crypto.getRandomValues() and are not saved or transmitted.",
            },
        ],
        relatedSlugs: ["uuid-generator", "hash-generator", "base64-converter"],
    },
    {
        slug: "sql-formatter",
        name: "SQL Formatter",
        shortDescription: "Format and uppercase SQL queries for better readability.",
        seoDescription: "Free online SQL Formatter. Beautify and indent SELECT, INSERT, UPDATE, and JOIN SQL queries instantly in your browser.",
        category: "developer-utilities",
        keywords: ["sql formatter", "sql beautifier", "format sql", "pretty print sql"],
        iconName: "database",
        howToUse: [
            "Paste a raw or single-line SQL query into the input editor.",
            "Click Format SQL to indent clauses (SELECT, FROM, WHERE, JOIN, ORDER BY).",
            "Copy the formatted query.",
        ],
        example: {
            title: "Formatting a SELECT query",
            input: "select id, name from users where active = 1 order by name asc;",
            output: "SELECT id, name\nFROM users\nWHERE active = 1\nORDER BY name ASC;",
        },
        faqs: [
            {
                question: "Does it modify string literals inside my SQL?",
                answer: "No. Quoted string literals are preserved while SQL keywords and clauses are formatted.",
            },
        ],
        relatedSlugs: ["json-formatter", "xml-formatter", "json-to-csv"],
    },
    {
        slug: "color-converter",
        name: "Color Converter",
        shortDescription: "Convert colors between HEX, RGB, and HSL with live color preview.",
        seoDescription: "Free online Color Converter. Convert HEX, RGB, and HSL color codes with an interactive color picker and contrast preview.",
        category: "developer-utilities",
        keywords: ["color converter", "hex to rgb", "rgb to hsl", "css color picker"],
        iconName: "swatch",
        howToUse: [
            "Enter a HEX code (e.g. #3b82f6) or pick a color with the visual swatch.",
            "View and copy the equivalent RGB and HSL CSS values.",
        ],
        example: {
            title: "Converting #3b82f6",
            input: "#3b82f6",
            output: "rgb(59, 130, 246) · hsl(217, 91%, 60%)",
        },
        faqs: [
            {
                question: "Does it support 3-digit and 6-digit HEX codes?",
                answer: "Yes, both #RGB shorthand and #RRGGBB formats are supported.",
            },
        ],
        relatedSlugs: ["css-minifier", "html-formatter", "base64-converter"],
    },
    {
        slug: "html-entity-encoder",
        name: "HTML Entity Encoder / Decoder",
        shortDescription: "Escape special characters to HTML entities or decode entities back to text.",
        seoDescription: "Free online HTML Entity Encoder and Decoder. Convert <, >, &, quotes, and special characters to HTML entities or decode them.",
        category: "encoders-decoders",
        keywords: ["html entity encoder", "html entity decoder", "escape html", "unescape html"],
        iconName: "code",
        howToUse: [
            "Choose Encode or Decode mode.",
            "Paste HTML markup or entity-encoded text.",
            "Copy the escaped or unescaped output.",
        ],
        example: {
            title: "Escaping an HTML tag",
            input: '<div class="app">5 > 3 & 2 < 4</div>',
            output: '&lt;div class=&quot;app&quot;&gt;5 &gt; 3 &amp; 2 &lt; 4&lt;/div&gt;',
        },
        faqs: [
            {
                question: "Why encode HTML entities?",
                answer: "Encoding special characters prevents browsers from interpreting user-supplied text as executable HTML markup.",
            },
        ],
        relatedSlugs: ["url-encoder-decoder", "html-formatter", "base64-converter"],
    },
    {
        slug: "json-to-csv",
        name: "JSON to CSV Converter",
        shortDescription: "Convert JSON arrays of objects into downloadable CSV spreadsheets.",
        seoDescription: "Free online JSON to CSV Converter. Transform JSON arrays into clean CSV tables and download .csv files directly in your browser.",
        category: "json-tools",
        keywords: ["json to csv", "convert json to csv", "json csv", "export json csv"],
        iconName: "table",
        isRecent: true,
        howToUse: [
            "Paste a JSON array of objects into the input editor.",
            "Click Convert to CSV to generate headers and rows automatically.",
            "Copy the CSV output or download it as a .csv file.",
        ],
        example: {
            title: "Converting user records",
            input: '[{"id":1,"name":"Ada"},{"id":2,"name":"Linus"}]',
            output: "id,name\n1,Ada\n2,Linus",
        },
        faqs: [
            {
                question: "How are nested objects or commas handled?",
                answer: "Values containing commas, quotes, or newlines are properly CSV-quoted, and nested objects are serialized as JSON strings.",
            },
        ],
        relatedSlugs: ["json-formatter", "xml-formatter", "sql-formatter"],
    },
    {
        slug: "ai-assistant",
        name: "AI Code Assistant",
        shortDescription: "Generate TypeScript interfaces from JSON, SQL from English, and regex patterns with Gemini AI.",
        seoDescription: "Free AI Code Assistant powered by Gemini. Convert JSON to TypeScript interfaces, generate SQL queries from plain English, and build regex patterns.",
        category: "developer-utilities",
        keywords: ["ai code assistant", "json to typescript", "english to sql", "ai regex generator", "gemini"],
        iconName: "zap",
        isPopular: true,
        isRecent: true,
        howToUse: [
            "Select a mode: JSON → TypeScript, English → SQL, or English → Regex.",
            "Enter your JSON payload or plain-English description.",
            "Click Generate with AI to get clean, copy-ready output.",
        ],
        example: {
            title: "JSON to TypeScript interface",
            input: '{"id": 1, "name": "SyntaxCrate", "active": true}',
            output: "export interface Root {\n  id: number;\n  name: string;\n  active: boolean;\n}",
        },
        faqs: [
            {
                question: "How is the AI Assistant configured?",
                answer: "It reads GEMINI_API_KEY and GEMINI_MODEL from server-side environment variables so your API key is never exposed to the browser.",
            },
            {
                question: "Are my prompts sent to an external API?",
                answer: "Yes, only when you use the AI Assistant or AI Regex Generator. All other 19 tools run 100% locally in your browser.",
            },
        ],
        relatedSlugs: ["regex-tester", "json-formatter", "sql-formatter"],
    },
];
export function getToolBySlug(slug) {
    return TOOLS.find((t) => t.slug === slug);
}
export function getToolsByCategory(categoryId) {
    return TOOLS.filter((t) => t.category === categoryId);
}
export function getRelatedTools(slugs) {
    return slugs
        .map((s) => getToolBySlug(s))
        .filter((t) => Boolean(t));
}

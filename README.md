# SyntaxCrate — Online Developer Tools Platform

SyntaxCrate is a fast, privacy-first collection of **19 browser-based developer utilities** built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **React Icons**. Every tool processes data locally in the user's browser with zero server storage.

## Included Tools

### Core Tools
- **JSON Formatter** (`/json-formatter`) — Format, minify, validate, and download JSON.
- **JWT Decoder** (`/jwt-decoder`) — Decode JWT header, payload, and expiration status (with signature-verification security notice).
- **Base64 Converter** (`/base64-converter`) — UTF-8-safe Base64 encode/decode with mode swap.
- **Regex Tester** (`/regex-tester`) — Live match highlighting, flags (`g`, `i`, `m`, `s`), capture groups, and ReDoS protection.

### Additional Tools
- URL Encoder / Decoder (`/url-encoder-decoder`)
- HTML Formatter (`/html-formatter`)
- CSS Minifier (`/css-minifier`)
- JavaScript Minifier (`/js-minifier`)
- XML Formatter (`/xml-formatter`)
- UUID Generator (`/uuid-generator`)
- Hash Generator (`/hash-generator`)
- Timestamp Converter (`/timestamp-converter`)
- Word Counter (`/word-counter`)
- Markdown Previewer (`/markdown-previewer`)
- Password Generator (`/password-generator`)
- SQL Formatter (`/sql-formatter`)
- Color Converter (`/color-converter`)
- HTML Entity Encoder / Decoder (`/html-entity-encoder`)
- JSON to CSV Converter (`/json-to-csv`)

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Set the environment variable `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://SyntaxCrate.yourdomain.com`).
4. Click **Deploy** — Vercel automatically builds and serves the Next.js App Router project.

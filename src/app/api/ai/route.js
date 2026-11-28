import { NextResponse } from "next/server";
const MAX_INPUT_LENGTH = 8000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const ipBuckets = new Map();
function checkRateLimit(ip) {
    const now = Date.now();
    const entry = ipBuckets.get(ip);
    if (!entry || now > entry.resetAt) {
        ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return true;
    }
    if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
        return false;
    }
    entry.count += 1;
    return true;
}
function buildSystemInstruction(mode) {
    switch (mode) {
        case "regex-generate":
            return [
                "You are a JavaScript regular expression expert.",
                "Given the user's description, return ONLY valid JSON with keys:",
                '{"pattern": "<ECMAScript regex without surrounding slashes>", "flags": "<subset of g,i,m,s>", "explanation": "<1-2 concise sentences>"}',
                "Avoid catastrophic backtracking (nested quantifiers). Do not wrap in markdown code fences.",
            ].join(" ");
        case "json-to-ts":
            return [
                "You are a TypeScript expert.",
                "Convert the user's JSON into clean, idiomatic TypeScript interfaces.",
                "Return ONLY the TypeScript code without markdown fences or extra commentary.",
            ].join(" ");
        case "sql-generate":
            return [
                "You are a SQL expert.",
                "Convert the user's plain-English request into a clean, formatted ANSI SQL query.",
                "Return ONLY the SQL query without markdown fences or extra commentary.",
            ].join(" ");
    }
}
export async function POST(request) {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const rawModel = (process.env.GEMINI_MODEL || "gemini-2.5-flash").trim();
    const model = rawModel.replace(/^models\//, "");
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
        return NextResponse.json({
            error: "Gemini AI is not configured. Set GEMINI_API_KEY and GEMINI_MODEL in your environment variables.",
        }, { status: 503 });
    }
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || "unknown";
    if (!checkRateLimit(clientIp)) {
        return NextResponse.json({ error: "Rate limit exceeded. Please wait a minute and try again." }, { status: 429 });
    }
    let body;
    try {
        body = (await request.json());
    }
    catch {
        return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
    }
    const mode = body.mode;
    const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
    if (mode !== "regex-generate" && mode !== "json-to-ts" && mode !== "sql-generate") {
        return NextResponse.json({ error: "Unsupported AI mode." }, { status: 400 });
    }
    if (!prompt) {
        return NextResponse.json({ error: "Prompt cannot be empty." }, { status: 400 });
    }
    if (prompt.length > MAX_INPUT_LENGTH) {
        return NextResponse.json({ error: `Input exceeds ${MAX_INPUT_LENGTH.toLocaleString()} characters.` }, { status: 400 });
    }
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    try {
        const geminiRes = await fetch(endpoint, {
            method: "POST",
            signal: AbortSignal.timeout(15000),
            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": apiKey,
            },
            body: JSON.stringify({
                systemInstruction: {
                    parts: [{ text: buildSystemInstruction(mode) }],
                },
                contents: [
                    {
                        role: "user",
                        parts: [{ text: prompt }],
                    },
                ],
                generationConfig: {
                    temperature: 0.2,
                    maxOutputTokens: 1024,
                    ...(mode === "regex-generate" ? { responseMimeType: "application/json" } : {}),
                },
            }),
        });
        if (!geminiRes.ok) {
            const errText = await geminiRes.text();
            let apiMessage = "";
            try {
                const parsedErr = JSON.parse(errText);
                apiMessage = parsedErr?.error?.message || "";
            }
            catch {
                apiMessage = "";
            }
            return NextResponse.json({
                error: apiMessage
                    ? `Gemini API (${geminiRes.status}): ${apiMessage}`
                    : `Gemini API request failed (${geminiRes.status}). Check GEMINI_API_KEY and GEMINI_MODEL.`,
            }, { status: 502 });
        }
        const data = (await geminiRes.json());
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() ?? "";
        if (!rawText) {
            return NextResponse.json({ error: "Gemini returned an empty response." }, { status: 502 });
        }
        if (mode === "regex-generate") {
            try {
                const parsed = JSON.parse(rawText);
                return NextResponse.json({
                    pattern: parsed.pattern ?? "",
                    flags: parsed.flags ?? "g",
                    explanation: parsed.explanation ?? "",
                });
            }
            catch {
                return NextResponse.json({ error: "Failed to parse AI regex output." }, { status: 502 });
            }
        }
        // Strip accidental markdown fences if present
        const cleaned = rawText
            .replace(/^```[a-zA-Z]*\n?/, "")
            .replace(/\n?```$/, "")
            .trim();
        return NextResponse.json({ result: cleaned });
    }
    catch (err) {
        if (err instanceof Error && err.name === "TimeoutError") {
            return NextResponse.json({ error: "Gemini API timed out after 15s. Please try again." }, { status: 504 });
        }
        return NextResponse.json({ error: "Unable to reach Gemini API. Please try again." }, { status: 502 });
    }
}

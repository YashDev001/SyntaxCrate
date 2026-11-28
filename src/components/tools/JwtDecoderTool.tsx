"use client";

import { useEffect, useMemo, useState } from "react";
import { FiAlertTriangle, FiCheckCircle, FiClock, FiFileText, FiShield, FiTrash2 } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";
import { CodeEditor } from "@/components/shared/CodeEditor";
import { decodeJwtToken } from "@/utils/jwt";

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyXzQyIiwibmFtZSI6IkRldlRvb2xraXQgVXNlciIsInJvbGUiOiJkZXZlbG9wZXIiLCJpYXQiOjE3MDAwMDAwMDAsImV4cCI6MTkwMDAwMDAwMH0.example_signature_not_verified";

export function JwtDecoderTool() {
  const [token, setToken] = useState(SAMPLE_JWT);
  const [nowSeconds, setNowSeconds] = useState<number | undefined>(undefined);

  useEffect(() => {
    const updateNow = () => setNowSeconds(Math.floor(Date.now() / 1000));
    const timer = setTimeout(updateNow, 0);
    return () => clearTimeout(timer);
  }, [token]);

  const decodedResult = useMemo(() => {
    if (!token.trim()) return { data: null, error: null };
    try {
      return { data: decodeJwtToken(token, nowSeconds), error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : "Invalid JWT token.",
      };
    }
  }, [token, nowSeconds]);

  const { data, error } = decodedResult;

  return (
    <div className="space-y-4">
      <div
        role="note"
        className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200"
      >
        <FiShield className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <div>
          <span className="font-semibold">Security Notice:</span> Decoding a JWT only reads its
          Base64Url header and payload. It <span className="font-semibold">does not verify</span>{" "}
          the cryptographic signature. Never paste or expose signing secrets in client-side tools.
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <ActionButton
          variant="ghost"
          icon={<FiFileText className="h-4 w-4" />}
          onClick={() => setToken(SAMPLE_JWT)}
        >
          Load Sample JWT
        </ActionButton>
        <ActionButton variant="danger" icon={<FiTrash2 className="h-4 w-4" />} onClick={() => setToken("")}>
          Clear
        </ActionButton>
      </div>

      <CodeEditor
        label="Encoded JWT Token"
        value={token}
        onChange={setToken}
        rows={4}
        placeholder="Paste your JWT here (header.payload.signature)..."
        showClear
        onClear={() => setToken("")}
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          <FiAlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {data && (
        <>
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm dark:border-zinc-800 dark:bg-zinc-900/60">
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Token Status:</span>
            {data.expiration.status === "valid" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                <FiCheckCircle className="h-3.5 w-3.5" />
                Not Expired
              </span>
            )}
            {data.expiration.status === "expired" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800 dark:bg-red-950/70 dark:text-red-300">
                <FiAlertTriangle className="h-3.5 w-3.5" />
                Expired
              </span>
            )}
            {data.expiration.status === "none" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                <FiClock className="h-3.5 w-3.5" />
                No exp Claim
              </span>
            )}

            {data.expiration.expDateIso && (
              <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                Expires: {data.expiration.expDateIso} ({data.expiration.expDateLocal})
              </span>
            )}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <CodeEditor
              label="Decoded Header"
              value={JSON.stringify(data.header, null, 2)}
              readOnly
              rows={10}
            />
            <CodeEditor
              label="Decoded Payload"
              value={JSON.stringify(data.payload, null, 2)}
              readOnly
              rows={10}
            />
          </div>
        </>
      )}
    </div>
  );
}

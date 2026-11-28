"use client";

import { useMemo, useState } from "react";
import { FiClock } from "react-icons/fi";
import { ActionButton } from "@/components/shared/ActionButton";

export function TimestampConverterTool() {
  const [epochInput, setEpochInput] = useState("1700000000");
  const [unit, setUnit] = useState<"auto" | "s" | "ms">("auto");
  const [dateInput, setDateInput] = useState("2026-01-15T12:00:00Z");

  const parsedEpoch = useMemo(() => {
    const num = Number(epochInput.trim());
    if (!epochInput.trim() || !Number.isFinite(num)) {
      return { error: "Enter a valid numeric Unix timestamp." };
    }
    const isMs = unit === "ms" || (unit === "auto" && Math.abs(num) >= 1e11);
    const ms = isMs ? num : num * 1000;
    const d = new Date(ms);
    if (Number.isNaN(d.getTime())) {
      return { error: "Timestamp out of valid JavaScript Date range." };
    }
    return {
      detectedUnit: isMs ? "milliseconds" : "seconds",
      iso: d.toISOString(),
      utc: d.toUTCString(),
      local: d.toLocaleString(),
      seconds: Math.floor(ms / 1000),
      milliseconds: Math.trunc(ms),
    };
  }, [epochInput, unit]);

  const parsedDate = useMemo(() => {
    if (!dateInput.trim()) return { error: "Enter a date string." };
    const d = new Date(dateInput.trim());
    if (Number.isNaN(d.getTime())) return { error: "Invalid date format." };
    return {
      seconds: Math.floor(d.getTime() / 1000),
      milliseconds: d.getTime(),
      iso: d.toISOString(),
    };
  }, [dateInput]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Unix Timestamp to Date
          </h2>
          <ActionButton
            icon={<FiClock className="h-4 w-4" />}
            onClick={() => setEpochInput(String(Math.floor(Date.now() / 1000)))}
          >
            Now
          </ActionButton>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={epochInput}
            onChange={(e) => setEpochInput(e.target.value)}
            aria-label="Unix timestamp"
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-950"
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value as "auto" | "s" | "ms")}
            aria-label="Timestamp unit"
            className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-950"
          >
            <option value="auto">Auto</option>
            <option value="s">Seconds</option>
            <option value="ms">Milliseconds</option>
          </select>
        </div>

        {"error" in parsedEpoch ? (
          <p className="text-sm text-red-600 dark:text-red-400">{parsedEpoch.error}</p>
        ) : (
          <dl className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">Detected:</dt>
              <dd>{parsedEpoch.detectedUnit}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">ISO 8601:</dt>
              <dd className="break-all text-right">{parsedEpoch.iso}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">UTC:</dt>
              <dd className="break-all text-right">{parsedEpoch.utc}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">Local:</dt>
              <dd className="break-all text-right">{parsedEpoch.local}</dd>
            </div>
          </dl>
        )}
      </div>

      <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Date String to Unix Timestamp
        </h2>

        <input
          type="text"
          value={dateInput}
          onChange={(e) => setDateInput(e.target.value)}
          aria-label="ISO or date string"
          placeholder="YYYY-MM-DDTHH:mm:ssZ"
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-950"
        />

        {"error" in parsedDate ? (
          <p className="text-sm text-red-600 dark:text-red-400">{parsedDate.error}</p>
        ) : (
          <dl className="space-y-2 rounded-lg border border-zinc-200 bg-zinc-50 p-3.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">Unix (seconds):</dt>
              <dd>{parsedDate.seconds}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">Unix (ms):</dt>
              <dd>{parsedDate.milliseconds}</dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-zinc-500">Normalized ISO:</dt>
              <dd className="break-all text-right">{parsedDate.iso}</dd>
            </div>
          </dl>
        )}
      </div>
    </div>
  );
}

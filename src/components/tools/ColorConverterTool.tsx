"use client";

import { useMemo, useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { copyToClipboard } from "@/utils/clipboard";
import { hexToRgb, hslToRgb, rgbToHex, rgbToHsl } from "@/utils/formatters";

export function ColorConverterTool() {
  const [hex, setHex] = useState("#4F46E5");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const colorInfo = useMemo(() => {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;
    const normalizedHex = rgbToHex(rgb);
    const hsl = rgbToHsl(rgb);
    return {
      hex: normalizedHex,
      rgb,
      hsl,
      rgbString: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      hslString: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
    };
  }, [hex]);

  const handleCopy = async (key: string, val: string) => {
    const ok = await copyToClipboard(val);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div
          className="h-32 w-full rounded-lg border border-zinc-200 shadow-inner dark:border-zinc-700"
          style={{ backgroundColor: colorInfo?.hex ?? "#000000" }}
        />
        <label className="flex w-full items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <span>Pick Color</span>
          <input
            type="color"
            value={colorInfo?.hex ?? "#4F46E5"}
            onChange={(e) => setHex(e.target.value.toUpperCase())}
            className="h-9 w-16 cursor-pointer rounded border-0 bg-transparent"
          />
        </label>
      </div>

      <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div>
          <label htmlFor="hex-input" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
            HEX Color
          </label>
          <input
            id="hex-input"
            type="text"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            placeholder="#4F46E5"
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-sm dark:border-zinc-700 dark:bg-zinc-950"
          />
          {!colorInfo && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
              Enter a valid 3-digit or 6-digit HEX code (e.g. #4F46E5).
            </p>
          )}
        </div>

        {colorInfo && (
          <div className="space-y-3">
            {[
              { key: "hex", label: "HEX", value: colorInfo.hex },
              { key: "rgb", label: "RGB", value: colorInfo.rgbString },
              { key: "hsl", label: "HSL", value: colorInfo.hslString },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950"
              >
                <div>
                  <span className="mr-3 text-xs font-semibold uppercase text-zinc-500">{item.label}</span>
                  <span className="font-mono text-sm text-zinc-900 dark:text-zinc-100">{item.value}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(item.key, item.value)}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:bg-zinc-800"
                >
                  {copiedKey === item.key ? <FiCheck className="h-3.5 w-3.5 text-emerald-500" /> : <FiCopy className="h-3.5 w-3.5" />}
                  <span>{copiedKey === item.key ? "Copied" : "Copy"}</span>
                </button>
              </div>
            ))}

            <div className="pt-2">
              <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Quick HSL Lightness Shift
              </div>
              <div className="flex gap-2">
                {[20, 40, 60, 80].map((l) => {
                  const shifted = rgbToHex(hslToRgb({ ...colorInfo.hsl, l }));
                  return (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setHex(shifted)}
                      title={shifted}
                      className="h-8 flex-1 rounded-md border border-zinc-200 dark:border-zinc-700"
                      style={{ backgroundColor: shifted }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

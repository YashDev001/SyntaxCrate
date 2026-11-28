import type { IconType } from "react-icons";
import {
  FiAlignLeft,
  FiClock,
  FiCode,
  FiCpu,
  FiDatabase,
  FiDroplet,
  FiFileText,
  FiGlobe,
  FiHash,
  FiKey,
  FiLink,
  FiLock,
  FiSearch,
  FiShield,
  FiSliders,
  FiTable,
  FiTerminal,
  FiTool,
  FiZap,
} from "react-icons/fi";

const ICON_MAP: Record<string, IconType> = {
  braces: FiCode,
  lock: FiLock,
  fileText: FiFileText,
  wrench: FiTool,
  flask: FiSliders,
  key: FiKey,
  binary: FiCpu,
  regex: FiSearch,
  link: FiLink,
  code: FiCode,
  code2: FiCode,
  palette: FiDroplet,
  terminal: FiTerminal,
  fingerprint: FiShield,
  hash: FiHash,
  clock: FiClock,
  alignLeft: FiAlignLeft,
  shield: FiShield,
  database: FiDatabase,
  swatch: FiDroplet,
  table: FiTable,
  zap: FiZap,
  globe: FiGlobe,
};

export function ToolIcon({
  name,
  className = "h-5 w-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICON_MAP[name] ?? FiCode;
  return <Icon className={className} aria-hidden="true" />;
}

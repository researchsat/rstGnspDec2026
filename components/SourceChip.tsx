import Link from "next/link";
import { CLAIM_SOURCES, SOURCES } from "@/lib/data";

/** Inline superscript citation that jumps to the referenced source row. */
export function SourceChip({ id, label }: { id?: string; label?: string }) {
  if (!id) return null;
  const srcs = CLAIM_SOURCES[id] || [];
  if (!srcs.length) return null;
  const first = SOURCES.find((s) => s.n === srcs[0]);
  return (
    <Link
      className="src"
      href={`/references?s=${srcs[0]}`}
      title={first ? "Source: " + first.text : "Source"}
    >
      {label || srcs[0]}
    </Link>
  );
}

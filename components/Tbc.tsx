import type { ReactNode } from "react";

/** Editorial marker for values the build spec left as [CONFIRM] / [ASSET]. */
export function Tbc({ children }: { children?: ReactNode }) {
  return (
    <span
      className="tbc"
      title="Placeholder marked [CONFIRM] in the build spec — needs verification before launch."
    >
      {children ?? "TBC — confirm"}
    </span>
  );
}

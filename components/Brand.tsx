import Link from "next/link";
import { LogoMark, LogoWordmark } from "./Logo";

/** Horizontal lockup: brand mark + wordmark. Colour follows the context (ink on paper, ivory on navy). */
export function Brand({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link className={"brand" + (onDark ? " brand--dark" : "")} href="/" aria-label="ResearchSat home">
      <LogoMark className="brand-mark" />
      <LogoWordmark className="brand-word" />
    </Link>
  );
}

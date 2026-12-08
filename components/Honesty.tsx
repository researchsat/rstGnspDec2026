import type { ReactNode } from "react";

export function Honesty({
  kicker,
  title,
  children,
  band
}: {
  kicker?: string;
  title: string;
  children: ReactNode;
  band?: boolean;
}) {
  return (
    <div className={"honesty" + (band ? " honesty--band" : "")}>
      {kicker ? <span className="honesty-kicker">{kicker}</span> : null}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

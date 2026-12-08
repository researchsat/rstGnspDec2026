import type { CSSProperties, ReactNode } from "react";

type SectionProps = {
  id?: string;
  label?: string;
  num?: string;
  children: ReactNode;
  band?: boolean;
  tight?: boolean;
  rule?: boolean;
  mint?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Section({ id, label, num, children, band, tight, rule, mint, className, style }: SectionProps) {
  const cls = ["section"];
  if (band) cls.push("section--band");
  if (mint) cls.push("section--mint");
  if (tight) cls.push("section--tight");
  if (rule) cls.push("section--rule");
  if (className) cls.push(className);
  return (
    <section id={id} className={cls.join(" ")} style={style}>
      <div className="wrap">
        {label ? (
          <div className="gutter">
            <div className="gutter-label">
              {num ? <span className="num">{num}</span> : null}
              {label}
            </div>
            <div>{children}</div>
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  );
}

type SectionPlainProps = {
  id?: string;
  children: ReactNode;
  band?: boolean;
  tight?: boolean;
  rule?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function SectionPlain({ id, children, band, tight, rule, className, style }: SectionPlainProps) {
  const cls = ["section"];
  if (band) cls.push("section--band");
  if (tight) cls.push("section--tight");
  if (rule) cls.push("section--rule");
  if (className) cls.push(className);
  return (
    <section id={id} className={cls.join(" ")} style={style}>
      <div className="wrap">{children}</div>
    </section>
  );
}

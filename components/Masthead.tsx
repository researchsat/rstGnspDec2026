import Image from "next/image";
import type { ReactNode } from "react";

type MastheadProps = {
  /** Short status line above the headline, e.g. "Ground stage · Available now". */
  kicker?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  /** Optional. Without it the opener is text only. */
  image?: string;
  alt?: string;
  /** Optional SVG/image overlay centered above the masthead photo. */
  overlay?: string;
  overlayAlt?: string;
  /** What the photograph shows, printed under it like a figure caption. */
  caption?: string;
  /** CSS object-position for the photo, e.g. "70% 40%". */
  focus?: string;
  /** Shorter figure for utility pages (FAQ, references, contact). */
  compact?: boolean;
  titleWidth?: string;
};

/** Page opener, laid out like the home hero: copy on the left, a framed figure on the right. */
export function Masthead({ kicker, title, lede, children, image, alt, overlay, overlayAlt, caption, focus, compact, titleWidth }: MastheadProps) {
  return (
    <section className={"hero masthead" + (compact ? " masthead--compact" : "") + (image ? "" : " masthead--text")}>
      <div className="wrap">
        <div className={image ? "heroA" : undefined}>
          <div>
            {kicker ? (
              <div className="hero-eyebrow-row">
                <p className="eyebrow"><span className="dot" /><span>{kicker}</span></p>
              </div>
            ) : null}
            <h1 style={{ maxWidth: titleWidth ?? (image ? "16ch" : "22ch") }}>{title}</h1>
            {lede ? <p className="lede hero-sub">{lede}</p> : null}
            {children}
          </div>
          {image ? (
          <figure className="figure masthead-fig">
            <div className="media-frame masthead-frame">
              <Image src={image} alt={alt ?? ""} fill priority sizes="(min-width: 1000px) 46vw, 100vw" style={{ objectFit: "cover", objectPosition: focus ?? "center" }} />
              {overlay ? (
                <>
                  <div className="masthead-scrim" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={overlay} alt={overlayAlt ?? ""} className="masthead-overlay" />
                </>
              ) : null}
            </div>
            {caption ? (
              <figcaption className="figure-cap"><span>{caption}</span></figcaption>
            ) : null}
          </figure>
          ) : null}
        </div>
      </div>
    </section>
  );
}

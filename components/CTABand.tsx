import Link from "next/link";

export function CTABand({ line, button, href = "/contact" }: { line: string; button: string; href?: string }) {
  return (
    <section className="ctaband">
      <div className="wrap">
        <div className="ctaband-inner">
          <div>
            <p className="eyebrow">Next step</p>
            <h2 className="mt-2">{line}</h2>
          </div>
          <div className="ctaband-actions">
            <Link className="btn btn--primary btn--lg" href={href}>
              {button}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

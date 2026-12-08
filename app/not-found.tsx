import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "62vh", display: "grid", placeItems: "center" }}>
      <div className="wrap-tight" style={{ textAlign: "center" }}>
        <p className="eyebrow eyebrow--plain" style={{ justifyContent: "center" }}>404</p>
        <h1 style={{ marginTop: "1rem" }}>That page removed itself.</h1>
        <p className="lede" style={{ margin: "1rem auto 2rem" }}>The link may be old. Start from the home page, or go straight to the evidence.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <Link className="btn btn--primary" href="/">Home</Link>
          <Link className="btn btn--ghost" href="/evidence">Evidence</Link>
        </div>
      </div>
    </section>
  );
}

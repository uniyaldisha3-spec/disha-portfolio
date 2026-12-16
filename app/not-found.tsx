import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container page-intro" style={{ minHeight: "60vh" }}>
      <h1 className="serif">This page wandered off.</h1>
      <p className="muted">Let’s get you back to the work.</p>
      <Link className="pill" href="/">← Home</Link>
    </section>
  );
}

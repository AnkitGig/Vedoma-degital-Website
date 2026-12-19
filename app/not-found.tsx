import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
      <div>
        <h1 style={{ fontSize: "clamp(40px,8vw,80px)", fontWeight: 800 }}>404</h1>
        <p style={{ margin: "12px 0 24px" }}>This page could not be found.</p>
        <Link href="/" className="btn btn-blue">Back to home</Link>
      </div>
    </main>
  );
}

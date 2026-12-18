import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="container section">
      <h1 className="section-title">Page not found.</h1>
      <Link href="/" className="btn btn-primary">
        Return home
      </Link>
    </main>
  );
}

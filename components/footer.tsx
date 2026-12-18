import { site } from '@/content/site';
export function Footer() {
  return (
    <footer className="footer">
      <div
        className="container"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 18,
          flexWrap: 'wrap',
        }}
      >
        <span>
          © {new Date().getFullYear()} Dikshant Singh. Built with Next.js,
          TypeScript and Tailwind CSS.
        </span>
        <span className="muted">Updated {site.updated}</span>
      </div>
    </footer>
  );
}

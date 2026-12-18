import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projects, projectBySlug } from '@/content/projects';
import { Architecture } from '@/components/architecture';
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projectBySlug(slug);
  return { title: p?.name || 'Project', description: p?.tagline };
}
export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  return (
    <main
      id="main"
      className="container"
      style={{ paddingTop: 72, paddingBottom: 110 }}
    >
      <Link
        href="/#projects"
        className="muted"
        style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}
      >
        <ArrowLeft size={16} /> Back to projects
      </Link>
      <div className="eyebrow" style={{ marginTop: 55 }}>
        {p.category} / Case study
      </div>
      <h1
        style={{
          fontSize: 'clamp(2.7rem,7vw,5.8rem)',
          letterSpacing: '-.07em',
          lineHeight: 1.1,
          fontWeight: 800,
          margin: '16px 0',
        }}
      >
        {p.name}
      </h1>
      <p
        className="muted"
        style={{ fontSize: 21, maxWidth: 750, lineHeight: 1.65 }}
      >
        {p.tagline}
      </p>
      <div
        style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '25px 0' }}
      >
        {p.stack.map((s) => (
          <span key={s} className="pill">
            {s}
          </span>
        ))}
      </div>
      {p.repo && (
        <a
          className="btn btn-primary"
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={16} /> Source repository <ArrowUpRight size={16} />
        </a>
      )}
      <div className="project-art" style={{ height: 300, marginTop: 40 }}>
        <div className="art-inner">{p.name}</div>
      </div>
      {p.status && (
        <p className="muted" style={{ fontSize: 13 }}>
          {p.status}
        </p>
      )}
      <div className="grid2" style={{ marginTop: 55 }}>
        <section>
          <div className="eyebrow">The problem</div>
          <h2 className="section-title">What needed solving</h2>
          <p className="muted" style={{ lineHeight: 1.85 }}>
            {p.problem}
          </p>
        </section>
        <section>
          <div className="eyebrow">The approach</div>
          <h2 className="section-title">How I approached it</h2>
          <p className="muted" style={{ lineHeight: 1.85 }}>
            {p.approach}
          </p>
        </section>
      </div>
      <section style={{ marginTop: 65 }}>
        <div className="eyebrow">System design</div>
        <h2 className="section-title">Architecture overview</h2>
        <Architecture architecture={p.architecture} />
      </section>
      <div className="grid2" style={{ marginTop: 65 }}>
        <section className="card">
          <div className="eyebrow">Features</div>
          <h2 style={{ fontSize: 27, fontWeight: 750, margin: '12px 0' }}>
            What it does
          </h2>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
            {p.features.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="card">
          <div className="eyebrow">Engineering decisions</div>
          <h2 style={{ fontSize: 27, fontWeight: 750, margin: '12px 0' }}>
            Challenges & solutions
          </h2>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
            {p.challenges.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      </div>
      <section style={{ marginTop: 65 }}>
        <div className="eyebrow">Outcome</div>
        <h2 className="section-title">Results</h2>
        <p className="muted" style={{ lineHeight: 1.8 }}>
          {p.results}
        </p>
      </section>
    </main>
  );
}

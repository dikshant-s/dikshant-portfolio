import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/content/projects';
import { ProjectImage } from '@/components/project-image';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card spotlight">
      {project.image ? (
        <ProjectImage
          src={project.image}
          alt={`${project.name} application screenshot`}
        />
      ) : (
        <div
          className="project-art"
          role="img"
          aria-label={`${project.name} abstract project preview; screenshot pending`}
        >
          <div className="art-inner">
            {project.name.length > 23
              ? project.name.slice(0, 19) + '…'
              : project.name}
          </div>
        </div>
      )}

      <div className="eyebrow">{project.category}</div>

      <h3
        style={{
          fontSize: 24,
          letterSpacing: '-.04em',
          fontWeight: 750,
          margin: '12px 0',
        }}
      >
        {project.name}
      </h3>

      <p className="muted" style={{ lineHeight: 1.7, minHeight: 55 }}>
        {project.tagline}
      </p>

      <div
        style={{ display: 'flex', gap: 7, flexWrap: 'wrap', margin: '18px 0' }}
      >
        {project.stack.slice(0, 5).map((t) => (
          <span className="pill" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          gap: 15,
          alignItems: 'center',
          flexWrap: 'wrap',
        }}
      >
        <Link
          href={`/projects/${project.slug}`}
          className="accent"
          style={{
            display: 'inline-flex',
            gap: 5,
            alignItems: 'center',
            fontWeight: 700,
          }}
        >
          Case study <ArrowUpRight size={16} />
        </Link>

        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} source code`}
          >
            <Github size={18} />
          </a>
        )}
      </div>
    </article>
  );
}
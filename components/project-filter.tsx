'use client';
import { useState } from 'react';
import { ProjectCard } from '@/components/project-card';
import type { Project } from '@/content/projects';
export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState('All');
  const options = ['All', ...new Set(projects.map((p) => p.category))];
  return (
    <>
      <div
        style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}
        role="group"
        aria-label="Filter projects"
      >
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className={`btn ${filter === o ? 'btn-primary' : ''}`}
            aria-pressed={filter === o}
            onClick={() => setFilter(o)}
          >
            {o}
          </button>
        ))}
      </div>
      <div className="grid3">
        {projects
          .filter((p) => filter === 'All' || p.category === filter)
          .map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
      </div>
    </>
  );
}

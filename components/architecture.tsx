'use client';
import { useState } from 'react';
import type { Project } from '@/content/projects';
export function Architecture({
  architecture,
}: {
  architecture: Project['architecture'];
}) {
  const [active, setActive] = useState<string | null>(null);
  if (!architecture.nodes.length)
    return <p className="muted">Architecture details coming soon.</p>;
  const node = architecture.nodes.find((n) => n.id === active);
  return (
    <div>
      <div
        className="diagram"
        aria-label="Interactive architecture component list"
      >
        {architecture.nodes.map((n, i) => (
          <div
            key={n.id}
            style={{ display: 'flex', alignItems: 'center', gap: 12 }}
          >
            {i > 0 && (
              <span aria-hidden="true" className="edge">
                →
              </span>
            )}
            <button
              type="button"
              className="node"
              aria-pressed={active === n.id}
              onClick={() => setActive(n.id)}
              style={{ borderWidth: active === n.id ? 2 : 1 }}
            >
              {n.label}
            </button>
          </div>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 12, fontSize: 13 }}>
        {node
          ? `${node.label}: ${node.kind} component. Connections: ${
              architecture.edges
                .filter((e) => e.from === node.id || e.to === node.id)
                .map(
                  (e) =>
                    `${e.from} → ${e.to}${e.label ? ' (' + e.label + ')' : ''}`,
                )
                .join('; ') || 'none documented'
            }`
          : 'Select a component to inspect its documented connections. Diagram is a conceptual overview, not a complete deployment topology.'}
      </p>
      <ul style={{ display: 'grid', gap: 7, marginTop: 12 }}>
        {architecture.edges.map((e, i) => (
          <li key={i} className="muted" style={{ fontSize: 13 }}>
            {architecture.nodes.find((n) => n.id === e.from)?.label} →{' '}
            {architecture.nodes.find((n) => n.id === e.to)?.label}
            {e.label ? ` · ${e.label}` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}

import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Mail,
  Download,
  MapPin,
} from 'lucide-react';
import {
  site,
  experience,
  skills,
  education,
  certifications,
} from '@/content/site';
import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/project-card';
import { ProjectFilter } from '@/components/project-filter';
import { ContactForm } from '@/components/contact-form';
import { getGithubRepos } from '@/lib/github';

export default async function Home() {
  const repos = await getGithubRepos();
  const featured = projects.filter((p) => p.featured);
  const other = projects.filter((p) => !p.featured);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    homeLocation: { '@type': 'Place', name: site.location },
    sameAs: [site.github, ...(site.linkedIn ? [site.linkedIn] : [])],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\u003c'),
        }}
      />

      <section className="hero">
        <div className="container" style={{ position: 'relative' }}>
          <div
            className="eyebrow"
            style={{ display: 'flex', alignItems: 'center', gap: 9 }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent)',
              }}
            />{' '}
            Backend Engineer · Hyderabad, India
          </div>
                    <p
            style={{
              fontSize: 'clamp(22px, 3vw, 32px)',
              fontWeight: 700,
              letterSpacing: '-.02em',
              margin: '18px 0 8px',
            }}
          >
            Hi, I’m <span className="accent">{site.name}</span>
          </p>
          <h1>
            Building secure
            <br />
            <span className="accent">systems.</span>
            <br />
            Designing for scale.
          </h1>
          <p>{site.intro}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View projects <ArrowRight size={16} />
            </a>
            <a href={site.resume} download className="btn">
              Download resume <Download size={16} />
            </a>
            <a href="#contact" className="btn">
              Contact <Mail size={16} />
            </a>
          </div>
          <div
            style={{
              display: 'flex',
              gap: 20,
              margin: '20px 0 38px',
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            {site.linkedIn && (
              <a href={site.linkedIn} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
            )}
            <span
              className="muted"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 13,
              }}
            >
              <MapPin size={15} /> Hyderabad, India
            </span>
          </div>
          <div className="terminal mono">
            <div className="dots">● ● ●</div>
            <div style={{ marginTop: 14 }}>
              <span className="accent">dikshant@backend</span>:~$ whoami
            </div>
            <div className="muted" style={{ marginTop: 8 }}>
              Java · Spring Boot · Microservices · Kafka
            </div>
            <div style={{ marginTop: 8 }}>
              <span className="accent">➜</span> building reliable systems
              <span className="accent">_</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container grid2" style={{ alignItems: 'center' }}>
          <div>
            <div className="eyebrow">01 / About</div>
            <h2 className="section-title">
              Engineering beyond
              <br />
              the endpoint.
            </h2>
          </div>
          <div>
            <p className="muted" style={{ fontSize: 18, lineHeight: 1.85 }}>
              {site.about}
            </p>
            <p className="muted" style={{ lineHeight: 1.8 }}>
              My interests span transaction reliability, service communication,
              system security and retrieval-augmented AI. I keep learning by
              building and investigating how things work internally.
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="container">
          <div className="eyebrow">02 / Experience</div>
          <h2 className="section-title">Where I’ve worked.</h2>
          <div className="timeline" style={{ maxWidth: 850 }}>
            {experience.map((e) => (
              <article key={e.id} className="timeline-item card">
                <div className="eyebrow">{e.period}</div>
                <h3 style={{ fontSize: 23, fontWeight: 750, margin: '9px 0' }}>
                  {e.role} <span className="accent">@ {e.company}</span>
                </h3>
                <p className="muted">{e.description}</p>
                <ul style={{ paddingLeft: 20, lineHeight: 1.8 }}>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                  {e.stack.map((s) => (
                    <span className="pill" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="projects">
        <div className="container">
          <div className="eyebrow">03 / Selected work</div>
          <h2 className="section-title">Built with intention.</h2>
          <p className="muted" style={{ maxWidth: 680, marginBottom: 28 }}>
            A closer look at the architecture, trade-offs and technical
            decisions behind my work, with screenshots from the running
            applications.
          </p>
          <div className="grid3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
                    {other.length > 0 && (
            <>
              <h3 style={{ fontSize: 26, fontWeight: 750, margin: '60px 0 20px' }}>
                Other projects
              </h3>
              <ProjectFilter projects={other} />
            </>
          )}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="container">
          <div className="eyebrow">04 / Toolkit</div>
          <h2 className="section-title">Technologies I work with.</h2>
          <div className="skills-grid">
            {skills.map((group) => (
              <div key={group.name} className="card">
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 18 }}>
                  {group.name}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {group.items.map((s) => (
                    <span className="pill" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="github">
        <div className="container">
          <div className="eyebrow">05 / Open source</div>
          <h2 className="section-title">Recent GitHub activity.</h2>
          <p className="muted" style={{ marginBottom: 24 }}>
            Public repositories from my personal GitHub profile, refreshed
            hourly. These are recently updated repositories, not a verified
            pinned list.
          </p>
          {repos.length ? (
            <div className="grid3">
              {repos.map((r) => (
                <a
                  key={r.id}
                  href={r.html_url}
                  className="card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <Github size={19} />
                    <ArrowUpRight size={18} />
                  </div>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 19,
                      margin: '16px 0 9px',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {r.name}
                  </h3>
                  <p className="muted" style={{ fontSize: 14, minHeight: 45 }}>
                    {r.description || 'Public repository'}
                  </p>
                  <div className="muted" style={{ fontSize: 12 }}>
                    {r.language || 'Mixed'} · ★ {r.stargazers_count}
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="card muted">
              GitHub activity is temporarily unavailable.{' '}
              <a className="accent" href={site.github}>
                View GitHub profile ↗
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="section" id="education">
        <div className="container">
          <div className="eyebrow">06 / Education</div>
          <h2 className="section-title">Foundations.</h2>
          <div className="grid2">
            <div className="card">
              <div className="eyebrow">{education.period}</div>
              <h3 style={{ fontSize: 23, fontWeight: 750, margin: '12px 0' }}>
                {education.degree}
              </h3>
              <p className="muted">{education.school}</p>
              <span className="pill">GPA {education.gpa}</span>
            </div>
            <div className="card">
              <h3 style={{ fontSize: 23, fontWeight: 750, marginBottom: 15 }}>
                Certifications
              </h3>
              {certifications.length ? (
                certifications.map((c) => (
                  <p key={c.title}>
                    {c.title} · {c.issuer}
                  </p>
                ))
              ) : (
                <p className="muted">
                  Verified certifications will appear here when added.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="container grid2">
          <div>
            <div className="eyebrow">07 / Get in touch</div>
            <h2 className="section-title">
              Let’s build
              <br />
              <span className="accent">something useful.</span>
            </h2>
            <p className="muted" style={{ lineHeight: 1.8, maxWidth: 460 }}>
              Interested in backend engineering, distributed systems or
              full-stack collaboration? Send me a note. The form activates once
              email credentials are configured.
            </p>
            <a
              className="accent"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Connect on GitHub{' '}
              <ArrowUpRight size={15} style={{ display: 'inline' }} />
            </a>
          </div>
          <div className="card">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
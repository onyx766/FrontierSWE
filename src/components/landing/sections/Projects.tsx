import Image from 'next/image';
import { Icon } from '@/components/landing/primitives/Icon';
import { Eyebrow } from '@/components/landing/primitives/SectionHeading';
import { Reveal, RevealGroup } from '@/components/primitives/Reveal';
import {
  archiveProjects,
  disciplineCounts,
  projectAnchor,
  projectsIntro,
  type LandingProject,
} from '@/data/landing';
import { cn } from '@/lib/utils';
import { ProjectsStarfield } from './ProjectsStarfield';
import styles from './Projects.module.css';

const pad = (value: number) => String(value).padStart(2, '0');

/** The summary's first sentence for the row, and whatever follows for Details. */
function splitSummary(summary: string): { lead: string; rest: string } {
  const match = /^(.+?[.!?])\s+(.*)$/s.exec(summary);
  return match ? { lead: match[1] as string, rest: match[2] as string } : { lead: summary, rest: '' };
}

/** A screenshot of the live product, or for open-source work a plain tile. */
function Thumb({ project }: { project: LandingProject }) {
  if (project.screenshot) {
    return (
      <div className={styles.thumb}>
        <Image
          src={project.screenshot.src}
          alt={project.screenshot.alt}
          width={1440}
          height={900}
          sizes="(min-width: 768px) 13rem, 6rem"
          className={styles.thumbImage}
        />
      </div>
    );
  }
  return (
    <div className={cn(styles.thumb, styles.thumbTile)} aria-hidden="true">
      <Icon name="code" strokeWidth={1.8} />
      <span>{project.openSource?.platform ?? project.category}</span>
    </div>
  );
}

function ProjectRow({ project, index }: { project: LandingProject; index: number }) {
  const { lead, rest } = splitSummary(project.summary);
  const verified = Boolean(project.engineering?.length);
  const points = project.engineering ?? project.capabilities ?? [];
  const hasDetails = Boolean(rest || points.length || project.openSource);
  const titleId = `${projectAnchor(project.slug)}-title`;

  return (
    <li id={projectAnchor(project.slug)} className={styles.row}>
      <Thumb project={project} />

      <div className={styles.heading}>
        <p className={styles.meta}>
          <span className={styles.num}>{pad(index + 1)}</span>
          <span className={styles.cat}>{project.category}</span>
          {project.openSource ? <span className={styles.oss}>Open source</span> : null}
        </p>
        <h3 id={titleId} className={styles.name}>
          {project.name}
        </h3>
      </div>

      <div className={styles.body}>
        <p className={styles.lead}>{lead}</p>
        <p className={styles.role}>
          <span className={styles.roleLabel}>My role</span>
          {project.contribution}
        </p>
        {project.stack.length ? (
          <ul className={styles.stack} aria-label="Technologies">
            {project.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}

        {hasDetails ? (
          <details className={styles.details}>
            <summary className={styles.detailsToggle}>
              Details
              <Icon name="chevron-down" strokeWidth={2} className={styles.chevron} />
            </summary>
            <div className={styles.detailsBody}>
              {rest ? <p>{rest}</p> : null}
              {points.length ? (
                <>
                  <p className={styles.detailsLabel}>{verified ? 'Key engineering work' : 'What it does'}</p>
                  <ul className={styles.points}>
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {project.openSource ? (
                <p className={styles.ossNote}>
                  {project.name} is a community-maintained open-source product. The work listed is my PHP
                  development on it, not the product itself.
                </p>
              ) : null}
            </div>
          </details>
        ) : null}
      </div>

      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.visit}
        aria-label={`Visit ${project.name} at ${project.host} (opens in a new tab)`}
      >
        <span>{project.host}</span>
        <Icon name="arrow-up-right" strokeWidth={2} />
      </a>
    </li>
  );
}

/**
 * Projects — the page's one dark band: a short heading with the disciplines
 * the work spans, then every project as one compact row. The longer notes on
 * each project sit behind a native Details toggle, so the list stays short
 * and still works without JavaScript.
 */
export function Projects() {
  const words = projectsIntro.title.split(' ');
  const accent = words.pop();

  return (
    <section id="projects" aria-labelledby="projects-title" className={cn('lp-section', styles.band)}>
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.glowViolet} />
        <div className={styles.glowLilac} />
        <div className={styles.glowPink} />
        <div className={styles.gridLines} />
        <ProjectsStarfield className={styles.stars} />
      </div>

      <div className="lp-container">
        <header className={styles.head}>
          <Reveal>
            <Eyebrow tone="dark">{projectsIntro.eyebrow}</Eyebrow>
            <h2 id="projects-title" className={styles.h2}>
              {words.join(' ')} <span className={styles.h2Accent}>{accent}</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className={styles.intro}>{projectsIntro.description}</p>
            <ul className={styles.disciplines} aria-label="Disciplines">
              {disciplineCounts.map((discipline) => (
                <li key={discipline.id}>
                  <Icon name={discipline.icon} strokeWidth={1.8} />
                  {discipline.label}
                  <span className={styles.disciplineCount}>{discipline.count}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </header>

        <RevealGroup as="ol" className={styles.list}>
          {archiveProjects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

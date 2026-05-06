import { PageShell } from "@/components/PageShell";
import { projects } from "@/data/site";

export default function ProjectsPage() {
  return (
    <PageShell command="projects" loadingText="scanning local experiments... found 3 projects." tab="xiaohei.dev / projects">
      <div className="lab-backdrop" aria-hidden="true">
        <svg viewBox="0 0 900 180" role="img" aria-label="ambient lab wave">
          <path d="M0 120 C 170 40, 230 190, 360 95 S 560 30, 700 90 S 840 110, 900 40" />
          <path d="M0 135 C 170 55, 230 205, 360 110 S 560 45, 700 105 S 840 125, 900 55" />
          <circle cx="215" cy="88" r="3" />
          <circle cx="390" cy="112" r="3" />
          <circle cx="655" cy="70" r="3" />
        </svg>
        <pre>{`lab@xiaohei.dev:~$ ls experiments/\ncybercupid/\nbookmate-xiaohei/\nxiaohei.dev/\n\n[10:24:12] all systems nominal.`}</pre>
      </div>
      <section className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="card-head">
              <h2>{project.title}</h2>
              <span className="status"><i />{project.status}</span>
            </div>
            <p>{project.description}</p>
            <pre className="project-preview">{project.preview}</pre>
            <div className="tag-row">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <footer>
              <span>• {project.version}</span>
              <span>▣ {project.date}</span>
              <span>›</span>
            </footer>
          </article>
        ))}
      </section>
      <section className="archive-strip">
        <p>// archive &amp; experiments</p>
        <div>
          <article><span>▱</span><strong>ideas</strong><p>12 items</p><b>›</b></article>
          <article><span>▧</span><strong>prototypes</strong><p>7 items</p><b>›</b></article>
          <article><span>⚒</span><strong>tools</strong><p>9 items</p><b>›</b></article>
          <article><span>▤</span><strong>notes</strong><p>23 items</p><b>›</b></article>
        </div>
      </section>
      <footer className="lab-footer"><span>keep building. ship quietly.</span><span>lab@xiaohei.dev ●</span></footer>
    </PageShell>
  );
}

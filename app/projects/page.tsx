import { PageShell } from "@/components/PageShell";
import { projects } from "@/data/site";

export default function ProjectsPage() {
  return (
    <PageShell command="projects">
      <section className="project-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card card">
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
            </footer>
          </article>
        ))}
      </section>

      <section className="archive-strip card">
        <p>// archive &amp; experiments</p>
        <div>
          <article><span>▱</span><strong>ideas</strong><p>12 items</p></article>
          <article><span>▧</span><strong>prototypes</strong><p>7 items</p></article>
          <article><span>⚒</span><strong>tools</strong><p>9 items</p></article>
          <article><span>▤</span><strong>notes</strong><p>23 items</p></article>
        </div>
      </section>

      <div className="lab-footer">
        <span>keep building. ship quietly.</span>
        <span>lab@xiaohei.dev ●</span>
      </div>
    </PageShell>
  );
}

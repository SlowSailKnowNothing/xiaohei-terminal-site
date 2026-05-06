import { PageShell } from "@/components/PageShell";
import { PromptLine } from "@/components/PromptLine";
import { writingGroups } from "@/data/site";

export default function WritingPage() {
  return (
    <PageShell command="writing">
      <section className="writing-layout">
        <div className="writing-main">
          <article className="featured-article card">
            <span>• FEATURED</span>
            <h1>The Intent Behind the Prompt</h1>
            <time>May 18, 2025</time>
            <p>Why the quality of our questions shapes the quality of everything we build with AI.</p>
            <footer>
              <span># AI Coding&nbsp;&nbsp;# Thinking</span>
              <a href="#">read article →</a>
            </footer>
          </article>
          <div className="archive-tree card">
            {writingGroups.map((group) => (
              <section key={group.name}>
                <div className="tree-folder">
                  <span>▾ ▱ {group.name}</span>
                  <b>{group.count}</b>
                </div>
                {group.articles.map(([title, date]) => (
                  <div className="tree-item" key={title}>
                    <span>└─ ▫ {title}</span>
                    <time>{date}</time>
                  </div>
                ))}
                <div className="tree-item muted"><span>...</span></div>
              </section>
            ))}
          </div>
        </div>

        <aside className="writing-side">
          <article className="card">
            <h2>WRITING ARCHIVE</h2>
            <p>▣ 32 articles</p>
            <p>▱ 4 categories</p>
            <p>▤ 2024 — 2025</p>
            <p>◷ ~ 18 min avg read</p>
            <hr />
            <p>Notes are experiments in clarity. Published in the spirit of building in public.</p>
            <em>— Xiaohei</em>
          </article>
          <article className="card">
            <h2>TAGS</h2>
            {["AI Coding 9", "Product 7", "Systems 8", "Attention 8", "Notes 5", "Essays 3"].map((tag) => (
              <span className="tag-chip" key={tag}># {tag}</span>
            ))}
            <a href="#">view all tags →</a>
          </article>
        </aside>
      </section>
      <PromptLine />
    </PageShell>
  );
}

import { PageShell } from "@/components/PageShell";
import { PromptLine } from "@/components/PromptLine";

const facts = [
  ["⌖", "Based in Shanghai", "Currently based in Shanghai, working at the intersection of AI, software, and product."],
  ["</>", "Focused", "Focused on AI coding, product experiments, and personal systems."],
  ["▧", "Builder", "I build tools that solve real problems—often the ones I run into myself."],
  ["✎", "Writer", "I write reflective notes about what I learn, ship, and think about."],
];

export default function AboutPage() {
  return (
    <PageShell command="about">
      <section className="identity-card card">
        <h1>Xiaohei</h1>
        <p className="identity-subtitle">R&amp;D Engineer / AI Coding Practitioner / Builder</p>
        <div className="identity-table">
          {facts.map(([icon, label, copy]) => (
            <article key={label} className="identity-row">
              <div className="identity-label">
                <span>{icon}</span>
                <strong>{label}</strong>
              </div>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="micro-card-grid" id="now">
        <article className="card"><span>✣</span><strong>Background</strong><p>Engineering · AI · Products</p></article>
        <article className="card"><span>&gt;_</span><strong>Primary Tools</strong><p>Python · TypeScript · AI</p></article>
        <article className="card"><span>▤</span><strong>Interests</strong><p>AI Systems · Writing · Design</p></article>
        <article className="card"><span>◌</span><strong>Currently</strong><p>Building in public</p></article>
      </section>

      <div className="section-divider" />
      <PromptLine />
    </PageShell>
  );
}

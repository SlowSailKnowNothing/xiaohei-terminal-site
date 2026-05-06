import Link from "next/link";
import { BrowserFrame } from "./BrowserFrame";

export function PageShell({
  children,
  command,
  loadingText,
  tab
}: {
  children: React.ReactNode;
  command?: string;
  loadingText?: string;
  tab?: string;
}) {
  return (
    <BrowserFrame tab={tab}>
      <div className="ambient-layer" aria-hidden="true" />
      <header className="site-header">
        <Link href="/" className="brand">xiaohei.dev</Link>
        <Link href="/" className="tiny-control" aria-label="back home">—</Link>
      </header>
      <section className="page-intro">
        <p className="tagline">A personal console for AI coding, product experiments, and modern self-management.</p>
        {command ? (
          <div className="command-status">
            <p>&gt; {command}</p>
            {loadingText ? <p className="muted">{loadingText}</p> : null}
          </div>
        ) : null}
      </section>
      {children}
    </BrowserFrame>
  );
}

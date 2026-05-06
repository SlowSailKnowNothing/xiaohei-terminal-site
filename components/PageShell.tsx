import Link from "next/link";

export function PageShell({
  children,
  command,
}: {
  children: React.ReactNode;
  command?: string;
}) {
  return (
    <>
      <nav className="statusbar">
        <Link href="/" className="statusbar-brand">
          <span className="back-arrow">←</span>
          xiaohei.dev
        </Link>
        <div className="statusbar-right">
          {command && <span>&gt; {command}</span>}
          <span className="status-dot" />
        </div>
      </nav>
      <div className="page-root">
        <div className="page-inner">{children}</div>
      </div>
    </>
  );
}

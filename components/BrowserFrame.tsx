export function BrowserFrame({ children, tab = "xiaohei.dev" }: { children: React.ReactNode; tab?: string }) {
  return (
    <main className="browser-shell" aria-label="xiaohei.dev mock browser frame">
      <div className="browser-topbar">
        <div className="traffic" aria-hidden="true">
          <span className="red" />
          <span className="yellow" />
          <span className="green" />
        </div>
        <div className="tab">{tab}</div>
        <div className="new-tab">+</div>
      </div>
      <div className="browser-addressbar">
        <span>←</span>
        <span>→</span>
        <span>↻</span>
        <div className="address">▣ xiaohei.dev</div>
        <span>☆</span>
        <span>⋮</span>
      </div>
      <div className="page-surface">{children}</div>
    </main>
  );
}

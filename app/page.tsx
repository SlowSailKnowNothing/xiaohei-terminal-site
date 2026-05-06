import { TerminalHome } from "@/components/TerminalHome";

export default function HomePage() {
  return (
    <>
      <nav className="statusbar">
        <span className="statusbar-brand">xiaohei.dev</span>
        <div className="statusbar-right">
          <span>shanghai · 上海</span>
          <span className="status-dot" />
        </div>
      </nav>
      <TerminalHome />
    </>
  );
}

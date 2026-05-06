import { BrowserFrame } from "@/components/BrowserFrame";
import { TerminalHome } from "@/components/TerminalHome";

export default function HomePage() {
  return (
    <BrowserFrame tab="xiaohei.dev">
      <div className="ambient-layer" aria-hidden="true" />
      <header className="site-header">
        <span className="brand">xiaohei.dev</span>
        <span className="tiny-control" aria-hidden="true">—</span>
      </header>
      <TerminalHome />
    </BrowserFrame>
  );
}

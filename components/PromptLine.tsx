export function PromptLine() {
  return (
    <div className="prompt-line" aria-label="terminal input prompt">
      <span>&gt;</span>
      <span className="cursor" />
    </div>
  );
}

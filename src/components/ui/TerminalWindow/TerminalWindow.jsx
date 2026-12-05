// Square-cornered terminal pane with a title bar. `tone` switches the accent
// between phosphor green (default) and amber.
export default function TerminalWindow({
  title,
  status,
  tone = "green",
  className = "",
  bodyClassName = "p-5 sm:p-7",
  actions,
  children,
  ...rest
}) {
  const border = tone === "amber" ? "border-term-amber/40" : "border-term-green/30";
  const accent = tone === "amber" ? "text-term-amber" : "text-term-green";

  return (
    <div className={`relative border ${border} bg-term-panel/90 box-glow ${className}`} {...rest}>
      <div className={`flex items-center justify-between gap-3 px-3 py-1.5 border-b ${border} bg-term-void/80 text-xs`}>
        <div className="flex items-center gap-2 min-w-0">
          <span className={`${accent} shrink-0`} aria-hidden="true">
            ■ □ □
          </span>
          {title && <span className="truncate text-term-dim">{title}</span>}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {status && <span className={accent}>{status}</span>}
          {actions}
        </div>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

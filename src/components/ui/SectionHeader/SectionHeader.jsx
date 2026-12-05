// Section heading written as the shell command that "prints" the section.
export default function SectionHeader({ command, title, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div>
        <p className="text-xs sm:text-sm text-term-dim">
          <span className="text-term-green">jlibriro@tour26</span>:<span className="text-term-amber">~</span>$ {command}
        </p>
        <h2
          className="glitch font-display text-4xl sm:text-5xl leading-none text-term-green text-glow mt-1"
          data-text={title}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

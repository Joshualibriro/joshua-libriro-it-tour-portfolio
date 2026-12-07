import ModalShell from "@/components/ui/ModalShell/ModalShell";

// Full-reader modal for a single journal entry.
export default function JournalModal({ entry, onClose }) {
  return (
    <ModalShell title={`less ~/journal/${entry.id}.log`} onClose={onClose}>
      <div className="space-y-5">
        <div>
          <p className="text-xs text-term-dim">
            {entry.day} <span className="text-term-line">|</span> {entry.date}
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-term-glow mt-1">{entry.title}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 border border-term-green/30">
            <p className="text-xs text-term-dim">visit 1/2</p>
            <p className="font-display text-3xl leading-none text-term-green text-glow mt-1">Jairosoft, INC</p>
          </div>
          <div className="p-3 border border-term-amber/35">
            <p className="text-xs text-term-dim">visit 2/2</p>
            <p className="font-display text-3xl leading-none text-term-amber text-glow-amber mt-1">
              PLDT VITRO, INC
            </p>
          </div>
        </div>

        <div className="text-sm sm:text-base text-term-glow/85 leading-relaxed whitespace-pre-line max-w-[70ch]">
          {entry.reflection}
        </div>

        {entry.fieldNotes?.map((notes) => (
          <figure key={notes.image} className="space-y-2">
            <figcaption className="text-xs text-term-green">
              cat ~/notes/{notes.company}: handwritten notes
            </figcaption>
            <a href={notes.image} target="_blank" rel="noopener noreferrer" className="block w-fit">
              <img
                src={notes.image}
                alt={notes.imageAlt}
                loading="lazy"
                className="w-full max-w-sm border border-term-green/40 hover:border-term-green transition-colors"
              />
            </a>
          </figure>
        ))}

        <p className="text-xs text-term-dim">(END) press Esc to close</p>
      </div>
    </ModalShell>
  );
}

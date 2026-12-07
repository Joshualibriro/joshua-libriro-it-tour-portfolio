import { JOURNAL_ENTRIES } from "@/data/journalEntries";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import TerminalWindow from "@/components/ui/TerminalWindow/TerminalWindow";

const STOPS = [
  {
    name: "Jairosoft, INC",
    role: "Software engineering",
    detail: "Agile product development and frontend architecture",
    tone: "green",
  },
  {
    name: "PLDT VITRO, INC",
    role: "Data center operations",
    detail: "Tier-III enterprise colocation and network infrastructure",
    tone: "amber",
  },
];

// Searchable list of journal entries. Opening an entry calls onReadEntry(entry).
export default function JournalSection({ searchQuery, onSearchChange, onReadEntry }) {
  const filteredJournals = JOURNAL_ENTRIES.filter((entry) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      entry.title.toLowerCase().includes(q) ||
      entry.summary.toLowerCase().includes(q) ||
      entry.reflection.toLowerCase().includes(q) ||
      entry.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <section id="journal" className="scroll-mt-24 space-y-6">
      <SectionHeader command="ls ~/journal" title="Journal entries">
        <label className="flex items-center gap-2 w-full sm:w-80 border border-term-green/40 bg-term-void/80 px-3 py-2 text-sm focus-within:border-term-green">
          <span className="text-term-green shrink-0">grep -i</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="search entries"
            aria-label="Search journal entries"
            className="w-full bg-transparent text-term-glow placeholder-term-dim caret-term-green focus:outline-none"
          />
        </label>
      </SectionHeader>

      {filteredJournals.length === 0 ? (
        <div className="border border-term-red/40 bg-term-void/80 p-8 text-sm">
          <p className="text-term-red">grep: no entries match &ldquo;{searchQuery}&rdquo;</p>
          <p className="text-term-dim mt-1">Try a company name or a tag, or clear the search.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredJournals.map((entry) => (
            <TerminalWindow
              key={entry.id}
              title={`~/journal/${entry.id}.log`}
              status={entry.day}
              bodyClassName=""
            >
              {/* Tour stops */}
              <div className="grid grid-cols-1 md:grid-cols-2 border-b border-term-line">
                {STOPS.map((stop, i) => {
                  const amber = stop.tone === "amber";
                  const notes = entry.fieldNotes?.find((n) => n.company === stop.name);
                  return (
                    <div
                      key={stop.name}
                      className={`p-5 sm:p-7 ${i === 0 ? "border-b md:border-b-0 md:border-r border-term-line" : ""}`}
                    >
                      <p className={`text-xs ${amber ? "text-term-amber" : "text-term-green"}`}>
                        stop {i + 1}/2: {stop.role}
                      </p>
                      <h3
                        className={`font-display text-4xl leading-none mt-3 ${
                          amber ? "text-term-amber text-glow-amber" : "text-term-green text-glow"
                        }`}
                      >
                        {stop.name}
                      </h3>
                      <p className="text-xs text-term-dim mt-2">{stop.detail}</p>
                      {notes && (
                        <a
                          href={notes.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-4 flex items-center gap-3 w-fit"
                        >
                          <img
                            src={notes.image}
                            alt={notes.imageAlt}
                            loading="lazy"
                            className={`w-16 aspect-[3/4] object-cover object-top border transition-colors ${
                              amber
                                ? "border-term-amber/40 group-hover:border-term-amber"
                                : "border-term-green/40 group-hover:border-term-green"
                            }`}
                          />
                          <span
                            className={`text-xs group-hover:text-term-glow transition-colors ${
                              amber ? "text-term-amber" : "text-term-green"
                            }`}
                          >
                            [ View handwritten notes ]
                          </span>
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Journal content */}
              <div className="p-5 sm:p-7 space-y-5">
                <p className="text-xs text-term-dim">
                  {entry.date} <span className="text-term-line">|</span> {entry.location}
                </p>

                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-term-glow">{entry.title}</h3>
                  <p className="text-term-glow/75 text-sm sm:text-base mt-2 leading-relaxed max-w-[75ch]">
                    {entry.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm text-term-green">Key takeaways</h4>
                  <ul className="space-y-1.5">
                    {entry.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-term-glow/80">
                        <span className="text-term-green shrink-0">[+]</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-term-line">
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 text-xs text-term-dim border border-term-line">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onReadEntry(entry)}
                    className="px-4 py-2 bg-term-green text-term-void font-semibold text-sm hover:bg-term-glow transition-colors"
                  >
                    [ Read full entry ]
                  </button>
                </div>
              </div>
            </TerminalWindow>
          ))}
        </div>
      )}
    </section>
  );
}

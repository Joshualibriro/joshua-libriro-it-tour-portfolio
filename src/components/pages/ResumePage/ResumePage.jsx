import {
  ACTIVITIES,
  EDUCATION,
  PROFESSIONAL_SUMMARY,
  PROJECTS,
  RESUME_CONTACT,
  RESUME_NAME,
  RESUME_TITLE,
  SKILL_GROUPS,
} from "@/data/resume";
import { CERTIFICATES } from "@/data/certificates";

function CvSection({ title, children }) {
  return (
    <section className="cv-section space-y-3">
      <h2 className="text-xs font-semibold tracking-[0.2em] uppercase text-term-green border-b border-term-green/30 pb-1.5">
        {title}
      </h2>
      {children}
    </section>
  );
}

function CvEntry({ heading, subheading, meta, details }) {
  return (
    <div className="cv-entry">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
        <h3 className="font-semibold text-term-glow">{heading}</h3>
        {meta && <p className="text-xs text-term-dim shrink-0">{meta}</p>}
      </div>
      {subheading && <p className="text-sm text-term-amber">{subheading}</p>}
      {details?.length > 0 && (
        <ul className="mt-2 space-y-1 text-sm text-term-glow/80 list-disc pl-5 marker:text-term-green">
          {details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

const joinPresent = (...parts) => parts.filter(Boolean).join(", ");

// Curriculum Vitae page. Laid out as a document; "Print / Save as PDF" uses the
// browser's print dialog, and the print styles in globals.css render it on white paper.
export default function ResumePage({ onBack }) {
  const contactItems = [
    RESUME_CONTACT.location,
    RESUME_CONTACT.email && (
      <a href={`mailto:${RESUME_CONTACT.email}`} className="hover:text-term-green">
        {RESUME_CONTACT.email}
      </a>
    ),
    RESUME_CONTACT.phone,
    ...RESUME_CONTACT.links.map((link) => (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-term-green">
        {link.label}
      </a>
    )),
  ].filter(Boolean);

  return (
    <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="cv-toolbar mb-6 flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="px-3 py-1.5 border border-term-green/40 text-term-green text-sm hover:bg-term-green/10 transition-colors"
        >
          cd ..
        </button>
        <button
          onClick={() => window.print()}
          className="px-3 py-1.5 bg-term-green text-term-void text-sm font-semibold hover:bg-term-glow transition-colors"
        >
          Print / Save as PDF
        </button>
      </div>

      <article id="cv-document" className="border border-term-green/30 bg-term-panel/90 box-glow p-6 sm:p-10 space-y-8">
        <header className="text-center space-y-2">
          <h1 className="font-display text-5xl sm:text-6xl leading-none text-term-green text-glow">{RESUME_NAME}</h1>
          <p className="text-term-amber text-sm">{RESUME_TITLE}</p>
          <p className="text-xs text-term-glow/70 flex flex-wrap justify-center gap-x-2">
            {contactItems.map((item, i) => (
              <span key={i}>
                {i > 0 && (
                  <span className="text-term-line mr-2" aria-hidden="true">
                    |
                  </span>
                )}
                {item}
              </span>
            ))}
          </p>
        </header>

        <CvSection title="Professional Summary">
          <p className="text-sm text-term-glow/85 leading-relaxed">{PROFESSIONAL_SUMMARY}</p>
        </CvSection>

        <CvSection title="Education">
          {EDUCATION.map((ed) => (
            <CvEntry
              key={ed.degree}
              heading={ed.degree}
              subheading={joinPresent(ed.institution, ed.location)}
              meta={ed.period}
              details={ed.details}
            />
          ))}
        </CvSection>

        <CvSection title="Industry Exposure">
          {ACTIVITIES.map((act) => (
            <CvEntry
              key={act.role}
              heading={act.role}
              subheading={joinPresent(act.organization, act.location)}
              meta={act.period}
              details={act.details}
            />
          ))}
        </CvSection>

        <CvSection title="Projects">
          {PROJECTS.map((p) => (
            <CvEntry
              key={p.id}
              heading={p.title}
              subheading={`${p.type} | ${p.technologies.join(", ")}`}
              meta={p.period}
              details={p.contributions}
            />
          ))}
        </CvSection>

        <CvSection title="Technical and Professional Skills">
          <dl className="grid grid-cols-1 sm:grid-cols-[13rem,1fr] gap-x-4 gap-y-1.5 text-sm">
            {SKILL_GROUPS.map((g) => (
              <div key={g.category} className="contents">
                <dt className="font-semibold text-term-glow">{g.category}</dt>
                <dd className="text-term-glow/80 mb-2 sm:mb-0">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </CvSection>

        <CvSection title="Certifications">
          {CERTIFICATES.map((c) => (
            <CvEntry
              key={c.id}
              heading="Certificate of Completion, Educational Tour in Davao"
              subheading={c.issuer}
              meta={c.date}
              details={[`Company visits: ${c.companiesVisited.join(" and ")}.`]}
            />
          ))}
        </CvSection>
      </article>
    </main>
  );
}

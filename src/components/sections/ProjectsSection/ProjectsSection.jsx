import { PROJECTS } from "@/data/resume";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import TerminalWindow from "@/components/ui/TerminalWindow/TerminalWindow";

// Project write-ups: description, key contributions, and technologies used.
export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 space-y-6">
      <SectionHeader command="ls ~/projects" title="Projects" />

      <div className="grid grid-cols-1 gap-6">
        {PROJECTS.map((project) => (
          <TerminalWindow key={project.id} title={`~/projects/${project.id}`} status={project.type}>
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl leading-none text-term-green text-glow">
                  {project.title}
                </h3>
                {project.period && <p className="text-xs text-term-dim mt-2">{project.period}</p>}
              </div>

              <p className="text-sm text-term-glow/80 leading-relaxed max-w-[75ch]">{project.description}</p>

              {project.contributions?.length > 0 && (
                <div>
                  <h4 className="text-term-amber text-sm mb-2">Key Contributions</h4>
                  <ul className="space-y-1.5 text-sm text-term-glow/80 max-w-[75ch]">
                    {project.contributions.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-term-green shrink-0" aria-hidden="true">
                          ▸
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-term-line">
                <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="text-xs text-term-green border border-term-green/40 px-2 py-0.5">
                      {tech}
                    </li>
                  ))}
                </ul>
                {project.links?.length > 0 && (
                  <div className="flex flex-wrap gap-4">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-term-green hover:underline"
                      >
                        {link.label} &gt;
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TerminalWindow>
        ))}
      </div>
    </section>
  );
}

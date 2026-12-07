import { SKILL_GROUPS } from "@/data/resume";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";

// Skills grouped by category, one panel per group.
export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <SectionHeader command="cat skills.txt" title="Skills" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILL_GROUPS.map((group) => (
          <div key={group.category} className="border border-term-line bg-term-panel/90 p-5 box-glow hover-lift">
            <h3 className="text-term-green text-sm font-semibold mb-3">{group.category}</h3>
            <ul className="space-y-1 text-sm">
              {group.items.map((skill) => (
                <li key={skill} className="text-term-glow/85">
                  <span className="text-term-green" aria-hidden="true">
                    ▸{" "}
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

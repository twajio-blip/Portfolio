import { Code2, Database, Layers, Terminal } from "lucide-react";
import { Reveal } from "./shared";
import type { SkillGroup } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Terminal,
  Database,
  Layers,
};

export default function Skills({
  skills = defaultPortfolioData.skills,
}: {
  skills?: SkillGroup[];
}) {
  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-28">
      <div className="container relative z-10">
        <Reveal>
          <p className="section-label">02 / My Toolkit</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-4xl font-bold sm:text-5xl">
              Technologies I <span className="gradient-text">work with.</span>
            </h2>
            <p className="max-w-sm text-sm leading-7 text-gray-500">
              Tools and technologies I use to design, develop and maintain
              modern web applications.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, index) => {
            const Icon = iconMap[group.icon_name] ?? Code2;

            return (
              <Reveal key={group.id || group.title} delay={index * 0.1}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#0a1316]/80 p-7 backdrop-blur-md transition hover:border-emerald-400/40 hover:bg-emerald-400/[0.04]">
                  <Icon size={27} className="text-emerald-300" />
                  <h3 className="mt-6 text-lg font-semibold">
                    {group.title}
                  </h3>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="skill-pill rounded-lg px-3 py-2 text-xs text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

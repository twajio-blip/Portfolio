import { Reveal } from "./shared";
import type { ExperienceItem } from "@/lib/portfolio-data";
import { defaultPortfolioData } from "@/lib/portfolio-data";

export default function Experience({
  experiences = defaultPortfolioData.experiences,
}: {
  experiences?: ExperienceItem[];
}) {
  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.06] py-28"
    >
      <div className="container relative z-10">
        <Reveal>
          <p className="section-label">03 / Experience</p>
          <h2 className="mt-5 text-4xl font-bold sm:text-5xl">
            My professional <span className="gradient-text">journey.</span>
          </h2>
        </Reveal>

        <div className="relative mt-16 ml-2 border-l border-emerald-400/30 pl-8 sm:ml-4 sm:pl-12">
          {experiences.map((exp, index) => (
            <Reveal key={exp.id || exp.role} delay={index * 0.15}>
              <div
                className={
                  index < experiences.length - 1 ? "relative pb-14" : "relative"
                }
              >
                <span
                  className={
                    exp.is_current
                      ? "absolute top-2 -left-[37px] h-4 w-4 rounded-full border-4 border-[#060b10] bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,.7)] sm:-left-[53px]"
                      : "absolute top-2 -left-[37px] h-4 w-4 rounded-full border-4 border-[#060b10] bg-cyan-400 sm:-left-[53px]"
                  }
                />

                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-bold">{exp.role}</h3>
                  {exp.is_current && (
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                      Current
                    </span>
                  )}
                </div>

                <p className="mt-2 text-emerald-300">
                  {exp.company} · {exp.period}
                </p>

                <p className="mt-5 max-w-2xl leading-8 text-gray-400">
                  {exp.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

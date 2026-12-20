import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
          03 / Internship
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Research &amp; Experience
        </h2>

        <div className="mt-8 space-y-6">
          {experience.map((item) => (
            <div
              key={item.role}
              className="rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                  <p className="text-sm text-slate-400">{item.organization}</p>
                </div>
                <span className="inline-block w-fit rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs text-[#38BDF8]">
                  {item.period}
                </span>
              </div>

              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
                {item.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
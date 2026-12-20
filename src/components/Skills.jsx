import { skillGroups } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">01 / Technical Stack</p>
      <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Skills &amp; Tools</h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-slate-800 bg-[#111827] p-6"
          >
            <h3 className="text-sm font-semibold text-white">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-slate-700/80 bg-[#0B0F17] px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
import { useState } from 'react'
import { Lock } from 'lucide-react'
import { projects } from '../data/portfolioData'

const categories = ['All', 'AI & Full-Stack', 'Computer Vision', 'IoT & Hardware']

export default function Projects() {
  const [active, setActive] = useState('All')

  const filtered =
    active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="projects" className="border-t border-slate-800/70 bg-[#0B0F17]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
              02 / Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Projects</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  active === cat
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8]'
                    : 'border-slate-800 bg-[#111827] text-slate-400 hover:border-slate-600 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.title}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-6 transition hover:-translate-y-0.5 hover:border-[#38BDF8]/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#38BDF8]">
                    {project.status}
                  </span>
                  <Lock size={13} className="shrink-0 text-slate-600" title="Private repository" />
                </div>

                <h3 className="mt-3 text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-0.5 text-xs text-slate-400">{project.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-[#0B0F17] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
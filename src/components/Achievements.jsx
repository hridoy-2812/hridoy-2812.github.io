import { Trophy } from 'lucide-react'
import { achievements } from '../data/portfolioData'

export default function Achievements() {
  return (
    <section id="achievements" className="border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
          04 / Recognition
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Achievements</h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-xl border border-slate-800 bg-[#111827] p-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                <Trophy size={18} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <span className="font-mono text-[11px] text-slate-500">· {item.date}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
import { ArrowDownRight, GraduationCap } from 'lucide-react'
import { education, metrics, profile } from '../data/portfolioData'

export default function Hero() {
  return (
    <section className="hero-grid relative border-b border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="animate-fade-up max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs text-[#38BDF8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            {profile.location}
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>

          <p className="mt-3 font-mono text-sm text-[#38BDF8] sm:text-base">
            {profile.role}
          </p>

          <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-6 flex items-start gap-2.5 text-sm text-slate-400">
            <GraduationCap size={18} className="mt-0.5 shrink-0 text-[#38BDF8]" />
            <span>
              {education.degree} · {education.university} (Expected {education.graduationYear})
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#0B0F17] transition hover:bg-[#7DD3FC]"
            >
              View Projects <ArrowDownRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-[#38BDF8]/60 hover:text-white"
            >
              Get in Touch
            </a>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-800 bg-[#111827]/90 p-5"
            >
              <div className="text-2xl font-bold text-white">{item.value}</div>
              <div className="mt-1 text-xs font-medium text-slate-300">{item.label}</div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
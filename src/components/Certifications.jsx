import { Award } from 'lucide-react'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  return (
    <section id="certifications" className="border-t border-slate-800/70">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
          05 / Learning
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Certifications</h2>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111827] p-5"
            >
              <Award size={16} className="text-[#38BDF8]" />
              <div className="mt-3">
                <h3 className="text-sm font-medium leading-snug text-slate-100">
                  {cert.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] text-slate-500">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
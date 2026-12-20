import { useEffect, useState } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'

function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.21 21.4 23.5 17.09 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-9.5 6.5H6.8V18h2.7V9.5ZM8.15 5.8a1.57 1.57 0 1 0 0 3.14 1.57 1.57 0 0 0 0-3.14ZM18 13.06c0-2.55-1.36-3.74-3.18-3.74-1.47 0-2.12.8-2.49 1.37V9.5h-2.7c.04.8 0 8.5 0 8.5h2.7v-4.75c0-.25.02-.5.1-.68.2-.5.66-1.02 1.43-1.02 1.01 0 1.44.77 1.44 1.9V18H18v-4.94Z" />
    </svg>
  )
}

export default function Contact() {
  const [email, setEmail] = useState('')
  const [copied, setCopied] = useState(false)

  // Assemble email dynamically on the client so it isn't hardcoded in static HTML
  useEffect(() => {
    setEmail(`${profile.emailUser}@${profile.emailDomain}`)
  }, [])

  const handleCopy = async () => {
    if (!email) return
    await navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer id="contact" className="border-t border-slate-800/80 bg-[#080B12]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
          06 / Contact
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Get in Touch</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
          Open to research collaborations, internships, and engineering discussions. Full CV
          available upon request via email.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {email && (
            <>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#0B0F17] transition hover:bg-[#7DD3FC]"
              >
                <Mail size={16} />
                {email}
              </a>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-4 py-2.5 text-sm text-slate-200 transition hover:border-[#38BDF8]/60"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy Email'}
              </button>
            </>
          )}

          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-4 py-2.5 text-sm text-slate-200 transition hover:border-[#38BDF8]/60"
          >
            <GithubIcon size={16} /> GitHub
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-4 py-2.5 text-sm text-slate-200 transition hover:border-[#38BDF8]/60"
          >
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>

        <p className="mt-12 font-mono text-xs text-slate-600">
          © {new Date().getFullYear()} {profile.name} · Built with React, Vite &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
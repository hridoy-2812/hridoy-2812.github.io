import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Contact from './components/Contacts'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-[#F3F4F6]">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Certifications />
      </main>
      <Contact />
    </div>
  )
}
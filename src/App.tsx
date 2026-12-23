import { useState } from 'react'
import { About } from './components/About'
import { Approach } from './components/Approach'
import { BeforeAfter } from './components/BeforeAfter'
import { Completed } from './components/Completed'
import { Contact, Footer } from './components/ContactFooter'
import { Hero } from './components/Hero'
import { KpiStrip } from './components/KpiStrip'
import { Nav } from './components/Nav'
import {
  CompletedModal,
  ConsultDrawer,
  CookieBanner,
  LegalModal,
  ProjectDrawer,
} from './components/Overlays'
import { Participation } from './components/Participation'
import { PhilosophyBand } from './components/PhilosophyBand'
import { Pillars } from './components/Pillars'
import { Portfolio } from './components/Portfolio'
import { ScrollProgress } from './components/ScrollProgress'
import type { CompletedProject, PortfolioProject } from './data'

export default function App() {
  const [consultOpen, setConsultOpen] = useState(false)
  const [consultProject, setConsultProject] = useState<string | undefined>()
  const [portfolioProject, setPortfolioProject] = useState<PortfolioProject | null>(null)
  const [completedProject, setCompletedProject] = useState<CompletedProject | null>(null)
  const [legal, setLegal] = useState<'cookies' | 'privacy' | null>(null)

  const openConsult = (projectName?: string) => {
    setPortfolioProject(null)
    setCompletedProject(null)
    setConsultProject(projectName)
    setConsultOpen(true)
  }

  return (
    <div className="bg-limestone text-body">
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:bg-limestone focus:px-3 focus:py-2"
      >
        Přeskočit na obsah
      </a>
      <ScrollProgress />
      <Nav onConsult={() => openConsult()} />
      <main id="obsah">
        <Hero onConsult={() => openConsult()} />
        <KpiStrip />
        <About />
        <Pillars />
        <PhilosophyBand />
        <Participation onConsult={() => openConsult()} />
        <BeforeAfter />
        <Portfolio onOpen={setPortfolioProject} />
        <Completed onOpen={setCompletedProject} />
        <Approach />
        <Contact onConsult={() => openConsult()} />
      </main>
      <Footer onCookies={() => setLegal('cookies')} onPrivacy={() => setLegal('privacy')} />

      <ProjectDrawer
        project={portfolioProject}
        onClose={() => setPortfolioProject(null)}
        onInquire={(project) => openConsult(project.title)}
      />
      <CompletedModal
        project={completedProject}
        onClose={() => setCompletedProject(null)}
        onInquire={(title) => openConsult(title)}
      />
      <ConsultDrawer
        open={consultOpen}
        projectName={consultProject}
        onClose={() => setConsultOpen(false)}
        onPrivacy={() => setLegal('privacy')}
      />
      <LegalModal kind={legal} onClose={() => setLegal(null)} />
      <CookieBanner onOpenCookies={() => setLegal('cookies')} />
    </div>
  )
}

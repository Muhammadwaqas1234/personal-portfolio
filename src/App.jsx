import Scene3D from './components/Scene3D'
import SideBackdrop from './components/SideBackdrop'
import Header from './components/Header'
import Home from './components/Home'
import AboutPanel from './components/panels/AboutPanel'
import ExperiencePanel from './components/panels/ExperiencePanel'
import SkillsPanel from './components/panels/SkillsPanel'
import ServicesPanel from './components/panels/ServicesPanel'
import ProjectsPanel from './components/panels/ProjectsPanel'
import ContactPanel from './components/panels/ContactPanel'
import { Footer } from './components/Footer'
import usePauseOffscreen from './usePauseOffscreen'

export default function App() {
  usePauseOffscreen()
  return (
    <>
      <Scene3D />
      <SideBackdrop />
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <Home />
        <div className="panels">
          <AboutPanel />
          <ExperiencePanel />
          <SkillsPanel />
          <ServicesPanel />
          <ProjectsPanel />
          <ContactPanel />
        </div>
      </main>

      <Footer />
    </>
  )
}

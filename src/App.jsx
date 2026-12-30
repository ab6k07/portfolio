import LeftColumn from './components/LeftColumn'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import ResumeLink from './components/ResumeLink'
import CursorGlow from './components/CursorGlow'
import VerticalEmail from './components/VerticalEmail'

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-slate-900">
      <CursorGlow />

      {/* Desktop: two columns */}
      <div className="hidden md:flex two-col">
        <LeftColumn />
        <div className="right-col">
          <About />
          <Experience />
          <Projects />
          <Education />
          <Contact />
          <ResumeLink />
          <VerticalEmail />
        </div>
      </div>

      {/* Mobile: single column */}
      <div className="md:hidden flex flex-col px-6 py-4">
        <LeftColumn />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <ResumeLink />
      </div>
    </div>
  )
}

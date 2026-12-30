import { SkillFilterProvider } from './context/SkillFilterContext'
import Nav from './components/Nav'
import CommandMenu from './components/CommandMenu'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary selection:text-primary-foreground">
      <Nav />
      <CommandMenu />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <footer className="border-t border-border bg-secondary/50 px-6 py-12 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Abhishek Maurya. Built with React + Vite + framer-motion.
      </footer>
    </div>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import Nav from './components/Nav'
import CommandMenu from './components/CommandMenu'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import VerticalEmail from './components/VerticalEmail'

const SECTION_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const PAGE_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
}

const sections = [Hero, About, Skills, Projects, Experience, Education, Contact]

export default function App() {
  const reduced = useReducedMotion()
  const initial = reduced ? 'visible' : 'hidden'
  const animate = 'visible'

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary selection:text-primary-foreground">
      <Nav />
      <CommandMenu />
      <VerticalEmail />
      <motion.div
        variants={PAGE_VARIANTS}
        initial={initial}
        animate={animate}
        className="relative"
      >
        {sections.map((Section, index) => (
          <motion.div
            key={Section.name || index}
            variants={SECTION_VARIANTS}
            initial={initial}
            animate={animate}
            className=""
          >
            <Section />
          </motion.div>
        ))}
      </motion.div>
      <footer className="border-t border-border bg-secondary/50 px-6 py-12 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Abhishek Maurya. Built with React + Vite + framer-motion.
      </footer>
    </div>
  )
}

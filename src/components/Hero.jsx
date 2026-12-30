import { motion } from 'framer-motion'
import CloudNetwork from './CloudNetwork'

const HERO_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
}

const CHILD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, staggerChildren: 0.12 },
  },
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[85vh] flex flex-col justify-center px-6">
      <CloudNetwork />
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          variants={CHILD_VARIANTS}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Final-year B.Tech CSE (Cloud Computing) &bull; Graduating 2027
          </span>
          <motion.h1
            variants={HERO_VARIANTS}
            className="text-5xl md:text-7xl font-bold tracking-tight"
          >
            Abhishek Maurya
          </motion.h1>
          <motion.p
            variants={HERO_VARIANTS}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Cloud and full-stack developer. I build full-stack web apps with React,
            Node.js and REST APIs, with hands-on experience in cloud fundamentals,
            LLM integration and product ownership.
          </motion.p>
          <motion.div
            variants={CHILD_VARIANTS}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-4 text-primary-foreground font-semibold shadow-lg hover:shadow-primary transition-all hover:scale-[1.02]"
              aria-label="View projects"
            >
              View Projects <span aria-hidden="true">&#8594;</span>
            </a>
            <a
              href="/abhishek-maurya-resume.pdf"
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-8 py-4 text-foreground font-semibold hover:bg-secondary transition-all hover:scale-[1.02]"
              aria-label="Download resume"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-background px-8 py-4 text-foreground font-semibold hover:bg-secondary transition-all hover:scale-[1.02]"
              aria-label="Contact"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

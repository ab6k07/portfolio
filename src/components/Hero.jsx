import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[85vh] flex flex-col justify-center items-center px-6 py-24 text-center">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-4 mb-10"
        >
          <span className="mono-label text-xs">Hello, I'm</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Abhishek Maurya
          </h1>
          <p className="mono-label text-sm">Cloud & Full-Stack Developer</p>
          <p className="mt-4 text-lg text-muted-foreground max-w-xl leading-relaxed">
            Final-year B.Tech CSE (Cloud Computing) student and startup
            co-founder. I build production web applications with React,
            Node.js and REST APIs, with hands-on experience in cloud
            platforms and LLM integration.
          </p>
          <a
            href="#projects"
            className="btn-soft mt-8 text-sm"
            aria-label="View projects"
          >
            View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

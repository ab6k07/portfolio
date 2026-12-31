import { motion } from 'framer-motion'
import SectionTitle from './SectionTitle'

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function About() {
  return (
    <section id="about" className="relative min-h-[70vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <SectionTitle number="01" title="About" />
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="md:w-1/2">
            <motion.div
              variants={ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <div className="absolute -inset-1 bg-primary rounded-2xl blur opacity-20" />
              <div className="relative rounded-2xl border border-border bg-card p-6 md:p-10 shadow-sm">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I'm a final-year B.Tech CSE (Cloud Computing) student at
                  Alliance University, Bengaluru, graduating in 2027, and a
                  startup co-founder seeking a software engineering internship.
                </p>
              </div>
            </motion.div>
          </div>
          <div className="md:w-1/2 space-y-4">
            <motion.div
              variants={ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              className="transition-all duration-300"
              style={{ transitionDelay: '100ms' }}
            >
              <h3 className="text-xl font-bold tracking-tight text-foreground">What I do</h3>
              <p className="mt-2 text-muted-foreground">
                I build full-stack web applications with React, Node.js and REST
                APIs, with hands-on experience in cloud fundamentals, LLM
                integration and product ownership.
              </p>
            </motion.div>
            <motion.div
              variants={ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              className="transition-all duration-300"
              style={{ transitionDelay: '200ms' }}
            >
              <h3 className="text-xl font-bold tracking-tight text-foreground">What I'm focused on</h3>
              <ul className="mt-2 space-y-2 text-muted-foreground list-triangle pl-5">
                <li>Cloud-native full-stack development</li>
                <li>Scalable architecture and cost-aware design</li>
                <li>LLM integration and local AI tooling</li>
                <li>Product ownership from idea to shipped feature</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

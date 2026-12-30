import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'
import { Code2, Zap, Layers, Rocket } from 'lucide-react'
import { cn } from '../lib/utils'

const CARDS = [
  {
    icon: Code2,
    title: 'Cloud-native full-stack',
    body: 'React frontends, Node.js/Express APIs and PostgreSQL/SQLite databases — deployed with Docker on Azure and AWS.',
  },
  {
    icon: Zap,
    title: 'LLM & local AI tooling',
    body: 'On-device assistants with Ollama/OpenJarvis and generative-AI workflows integrated into real products.',
  },
  {
    icon: Layers,
    title: 'Product ownership',
    body: 'Startup co-founder experience — taking features from idea to shipped product, including design and growth.',
  },
  {
    icon: Rocket,
    title: 'Deployment & DevOps',
    body: 'CI/CD, containerization and cloud fundamentals (AZ-900 certified) for reliable, cost-aware releases.',
  },
]

export default function WhatIOffer() {
  return (
    <section id="offer" className="relative min-h-[85vh] scroll-mt-24 px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-bg" />

      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="mb-2">
          <div className="flex items-end gap-4 mb-16">
            <span className="h-1 w-12 rounded-full bg-primary" />
            <div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">What I Offer</h2>
              <span className="accent-bar" />
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              whileInView={{ opacity: 1, y: 0, transition: { delay: i * 0.08 } }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -6 }}
              className={cn(
                'rounded-2xl border border-border bg-card p-8 shadow-sm transition-colors hover:shadow-lg group',
              )}
            >
              <div
                className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors group-hover:scale-110',
                  'bg-primary/10 text-primary',
                )}
              >
                <card.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-bold text-foreground mb-3">{card.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

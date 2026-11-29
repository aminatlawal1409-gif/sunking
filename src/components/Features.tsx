import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Sun, Fan, BatteryCharging, ShieldCheck, Settings2, Leaf } from 'lucide-react'
import { FEATURES } from '../data/content'
import type { Feature } from '../types'

const iconMap: Record<string, typeof Sun> = {
  Sun,
  Fan,
  BatteryCharging,
  ShieldCheck,
  Settings2,
  Leaf,
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = iconMap[feature.icon] || Sun

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
      className="card-hover glass rounded-2xl p-8 relative overflow-hidden group"
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-solar-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Icon */}
      <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-solar-orange/20 to-brand-400/10 border border-brand-400/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-solar-orange/40 transition-all duration-300">
        <Icon className="w-7 h-7 text-solar-orange" />
      </div>

      <h3 className="relative font-display text-xl font-bold text-brand-50 mb-3">
        {feature.title}
      </h3>
      <p className="relative text-brand-50/60 leading-relaxed">
        {feature.description}
      </p>

      {/* Number watermark */}
      <span className="absolute top-4 right-6 font-display text-6xl font-bold text-brand-400/5 select-none">
        {String(index + 1).padStart(2, '0')}
      </span>
    </motion.div>
  )
}

export default function Features() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section id="features" className="relative py-24 lg:py-32 bg-midnight-900 overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-solar-orange/5 blur-[120px] rounded-full" />
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-orange font-medium mb-4"
          >
            Product Features
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            Engineered for{' '}
            <span className="text-gradient-solar">performance</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-50/50"
          >
            Every component of the Sunking Solar Fan is designed with cutting-edge technology
            to deliver unmatched cooling efficiency, reliability, and sustainability.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

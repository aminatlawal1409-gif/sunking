import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Shield, Thermometer, Clock, CheckCircle2 } from 'lucide-react'
import { DURABILITY_STATS } from '../data/content'
import type { Stat } from '../types'

function StatCounter({ stat, index }: { stat: Stat; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (inView) {
      const duration = 2000
      const steps = 80
      const increment = stat.value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= stat.value) {
          setCount(stat.value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [inView, stat.value])

  const formatCount = (val: number) => {
    return val.toLocaleString()
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-gradient-solar">
        {formatCount(count)}
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm text-brand-50/50">{stat.label}</div>
    </motion.div>
  )
}

const durabilityPoints = [
  {
    icon: Shield,
    title: 'IP65 Weatherproof',
    text: 'Sealed against dust and water jets. Built for both indoor and outdoor use.',
  },
  {
    icon: Thermometer,
    title: 'Heat Resistant Motor',
    text: 'Copper-wound motor rated for continuous operation in temperatures up to 55°C.',
  },
  {
    icon: Award,
    title: 'Premium Materials',
    text: 'Aerospace-grade aluminum blades with UV-resistant ABS housing. No rust, no fade.',
  },
  {
    icon: Clock,
    title: '10-Year Lifespan',
    text: 'Tested for 50,000+ hours of continuous operation before any degradation.',
  },
]

export default function Durability() {
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-100px' })

  return (
    <section
      id="durability"
      className="relative py-24 lg:py-32 bg-gradient-to-b from-midnight-900 to-midnight-800 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-brand-400/5 blur-[150px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-orange font-medium mb-4"
          >
            Built to Last
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            Uncompromising{' '}
            <span className="text-gradient-solar">durability</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg text-brand-50/50"
          >
            We don't just build fans. We build cooling solutions that stand the test of time,
            weather, and daily use. Every unit undergoes rigorous quality testing.
          </motion.p>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl px-6 py-10 sm:px-12 mb-16"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {DURABILITY_STATS.map((stat, i) => (
              <StatCounter key={stat.label} stat={stat} index={i} />
            ))}
          </div>
        </motion.div>

        {/* Durability points grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {durabilityPoints.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-2xl p-8 flex gap-5 card-hover"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-solar-orange/20 to-brand-400/10 border border-brand-400/20 flex items-center justify-center">
                <point.icon className="w-7 h-7 text-solar-orange" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-brand-50 mb-2 flex items-center gap-2">
                  {point.title}
                  <CheckCircle2 className="w-5 h-5 text-brand-400" />
                </h3>
                <p className="text-brand-50/60 leading-relaxed">{point.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

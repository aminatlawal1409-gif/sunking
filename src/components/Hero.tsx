import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { Sun, Zap, BatteryFull, Wind } from 'lucide-react'
import { HERO_STATS } from '../data/content'
import type { Stat } from '../types'

/* ─── Animated counter ─────────────────────────────────────── */
function AnimatedCounter({ stat, delay }: { stat: Stat; delay: number }) {
  const ref   = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    const steps    = 60
    const increment = stat.value / steps
    let current    = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= stat.value) { setCount(stat.value); clearInterval(timer) }
      else setCount(Math.floor(current))
    }, duration / steps)
    return () => clearInterval(timer)
  }, [inView, stat.value])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="text-3xl sm:text-4xl font-display font-bold text-gradient-solar">
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="text-xs text-brand-50/50 mt-1">{stat.label}</div>
    </motion.div>
  )
}

/* ─── Hero ─────────────────────────────────────────────────── */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const glowY      = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const glowOpacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const textY      = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-midnight-900 noise"
    >
      {/* Background glow blobs */}
      <motion.div
        style={{ y: glowY, opacity: glowOpacity }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-solar-yellow/10 blur-[130px]"
      />
      <motion.div
        style={{ y: glowY, opacity: glowOpacity }}
        className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-brand-400/8 blur-[100px]"
      />

      {/* Grid bg + gradient overlay */}
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-900/60 via-midnight-900/20 to-midnight-900" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left: copy ── */}
          <motion.div style={{ y: textY }}>
            {/* Live badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-solar-yellow opacity-75 pulse-ring" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-solar-yellow" />
              </span>
              <span className="text-sm text-brand-50/80">Premium Solar-Powered Cooling</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-brand-50"
            >
              Beat the heat with{' '}
              <span className="text-gradient-solar">solar power</span>{' '}
              that never quits
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 text-lg text-brand-50/60 max-w-xl"
            >
              The Sun King Solar Fan delivers powerful, reliable cooling powered entirely
              by the sun. Zero electricity bills, zero grid dependency. Built to last,
              designed to impress.
            </motion.p>

            {/* Feature badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {[
                { icon: Sun,        label: '100% Solar' },
                { icon: BatteryFull,label: '72hr Battery' },
                { icon: Wind,       label: 'Powerful Airflow' },
                { icon: Zap,        label: 'Zero Bills' },
              ].map((badge) => (
                <div
                  key={badge.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl glass-light text-sm text-brand-50/80"
                >
                  <badge.icon className="w-4 h-4 text-solar-yellow" />
                  {badge.label}
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <button
                onClick={() =>
                  document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-shimmer px-8 py-4 rounded-xl bg-solar-yellow text-midnight-900
                           font-bold text-lg hover:bg-brand-300 hover:shadow-xl
                           hover:shadow-solar-yellow/30 transition-all"
              >
                Book Your Delivery
              </button>
              <button
                onClick={() =>
                  document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-4 rounded-xl glass text-brand-50 font-semibold text-lg
                           hover:border-solar-yellow/40 transition-all"
              >
                View Pricing
              </button>
            </motion.div>
          </motion.div>

          {/* ── Right: product showcase image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex items-center justify-center"
          >
            {/* Yellow glow halo behind image */}
            <div className="absolute inset-0 radial-glow blur-2xl opacity-60" />

            {/* Gentle float */}
            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-lg"
            >
              <img
                src="/showcase.png"
                alt="Sun King Solar Fan – 360° Showcase (front, side and back views with solar panel)"
                className="w-full h-auto object-contain drop-shadow-2xl"
                loading="eager"
              />
            </motion.div>

            {/* Floating stat pill – Solar Efficiency */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="absolute top-6 left-0 glass rounded-2xl px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-solar-yellow" />
                <div>
                  <div className="text-xs text-brand-50/50">Solar Efficiency</div>
                  <div className="text-sm font-semibold text-brand-50">98%</div>
                </div>
              </div>
            </motion.div>

            {/* Floating stat pill – Battery Life */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="absolute bottom-10 right-0 glass rounded-2xl px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <BatteryFull className="w-5 h-5 text-solar-yellow" />
                <div>
                  <div className="text-xs text-brand-50/50">Battery Life</div>
                  <div className="text-sm font-semibold text-brand-50">72 Hours</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 lg:mt-24 glass rounded-2xl px-6 py-8 sm:px-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {HERO_STATS.map((stat, i) => (
              <AnimatedCounter key={stat.label} stat={stat} delay={i * 0.1} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

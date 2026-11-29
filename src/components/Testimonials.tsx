import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { TESTIMONIALS } from '../data/content'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const headerRef = useRef<HTMLDivElement>(null)
  const inView = useInView(headerRef, { once: true, margin: '-100px' })

  const next = () => setCurrent((p) => (p + 1) % TESTIMONIALS.length)
  const prev = () => setCurrent((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)

  useEffect(() => {
    const timer = setInterval(next, 6000)
    return () => clearInterval(timer)
  }, [])

  const testimonial = TESTIMONIALS[current]

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-midnight-800 to-midnight-900 overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-solar-orange/5 blur-[140px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full glass-light text-sm text-solar-orange font-medium mb-4"
          >
            Customer Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-50"
          >
            Loved by thousands of{' '}
            <span className="text-gradient-solar">happy customers</span>
          </motion.h2>
        </div>

        {/* Testimonial card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass rounded-3xl p-8 sm:p-12">
            {/* Quote icon */}
            <div className="absolute top-8 right-8 text-brand-400/10">
              <Quote className="w-20 h-20" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-solar-orange text-solar-orange" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-lg sm:text-xl text-brand-50/80 leading-relaxed font-light italic">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-solar-orange to-brand-400 flex items-center justify-center text-midnight-900 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-brand-50">{testimonial.name}</div>
                    <div className="text-sm text-brand-50/50">{testimonial.location}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-brand-50/60 hover:text-solar-orange hover:border-solar-orange/30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current
                      ? 'w-8 bg-solar-orange'
                      : 'w-2 bg-brand-50/20 hover:bg-brand-50/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-brand-50/60 hover:text-solar-orange hover:border-solar-orange/30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

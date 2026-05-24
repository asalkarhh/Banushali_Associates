import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import testimonials from '../data/testimonials.json'

export default function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => c === 0 ? testimonials.length - 1 : c - 1)
  const next = () => setCurrent(c => c === testimonials.length - 1 ? 0 : c + 1)

  return (
    <section className="py-20 lg:py-32 bg-navy-950 relative overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-navy-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-white/5 text-gold-400 text-sm font-medium rounded-full mb-4 border border-white/10">
            Client Testimonials
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            What Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
              Clients Say
            </span>
          </h2>
        </motion.div>

        {/* Desktop - Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
            >
              <Quote size={28} className="text-gold-400/30 mb-4" />
              <p className="text-white/70 text-sm leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-gold-400" fill="currentColor" />
                ))}
              </div>
              <div>
                <div className="text-white font-semibold text-sm">{t.name}</div>
                <div className="text-white/40 text-xs">{t.designation}, {t.company}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile - Carousel */}
        <div className="md:hidden">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
          >
            <Quote size={28} className="text-gold-400/30 mb-4" />
            <p className="text-white/70 text-sm leading-relaxed mb-6">{testimonials[current].text}</p>
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: testimonials[current].rating }).map((_, j) => (
                <Star key={j} size={14} className="text-gold-400" fill="currentColor" />
              ))}
            </div>
            <div>
              <div className="text-white font-semibold text-sm">{testimonials[current].name}</div>
              <div className="text-white/40 text-xs">{testimonials[current].designation}, {testimonials[current].company}</div>
            </div>
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button onClick={prev} className="p-2 text-white/50 hover:text-white transition-colors">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-gold-400 w-6' : 'bg-white/20'}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 text-white/50 hover:text-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

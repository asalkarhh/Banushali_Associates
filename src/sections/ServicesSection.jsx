import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  ReceiptIndianRupee, Landmark, ShieldCheck, Scale, FileCheck,
  Globe, TrendingUp, Rocket, Calculator, ClipboardList
} from 'lucide-react'
import services from '../data/services.json'

const iconMap = {
  ReceiptIndianRupee, Landmark, ShieldCheck, Scale, FileCheck,
  Globe, TrendingUp, Rocket, Calculator, ClipboardList
}

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-20 lg:py-32 bg-navy-950" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-white/5 text-gold-400 text-sm font-medium rounded-full mb-4 border border-white/10">
            Our Services
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Comprehensive{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-300">
              Professional Services
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            End-to-end financial, taxation, and compliance solutions tailored to your business needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {services.map((service, i) => {
            const IconComponent = iconMap[service.icon]
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-gold-400/30 hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400/20 to-gold-400/5 flex items-center justify-center mb-4 group-hover:from-gold-400/30 group-hover:to-gold-400/10 transition-all duration-300">
                  {IconComponent && <IconComponent size={22} className="text-gold-400" />}
                </div>
                <h3 className="text-white font-semibold text-base mb-2 group-hover:text-gold-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 font-semibold rounded-xl hover:from-gold-300 hover:to-gold-400 transition-all duration-300 shadow-xl shadow-gold-400/10"
          >
            Discuss Your Requirements
          </a>
        </motion.div>
      </div>
    </section>
  )
}

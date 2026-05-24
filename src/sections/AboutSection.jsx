import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2, Award, Users, Building2, TrendingUp, Target, Handshake } from 'lucide-react'

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <span ref={ref}>
      {isInView ? value : '0'}{suffix}
    </span>
  )
}

const stats = [
  { icon: Award, value: '40+', label: 'Years of Excellence', color: 'from-gold-400 to-gold-500' },
  { icon: Users, value: '100+', label: 'Qualified Professionals', color: 'from-navy-600 to-navy-700' },
  { icon: Building2, value: '5+', label: 'Office Locations', color: 'from-gold-400 to-gold-500' },
  { icon: TrendingUp, value: '5000+', label: 'Satisfied Clients', color: 'from-navy-600 to-navy-700' },
]

const strengths = [
  'Multi-disciplinary practice covering all areas of finance & compliance',
  'Dedicated teams for GST, Direct Tax, Audit & Corporate Law',
  'Pan-India presence with offices in key business centers',
  'Technology-driven processes for efficient service delivery',
  'Strong track record in complex litigation & representation',
  'Trusted by Fortune 500 companies and leading Indian businesses',
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-20 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-navy-50 text-navy-700 text-sm font-medium rounded-full mb-4">
            About Our Firm
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            A Legacy of{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Trust & Excellence
            </span>
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            For over four decades, Banushali & Associates has been a cornerstone of professional excellence
            in chartered accountancy and business advisory.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="space-y-6">
              <p className="text-navy-600 text-lg leading-relaxed">
                Established in 1983, <strong className="text-navy-800">Banushali & Associates</strong> is a
                premier Chartered Accountancy firm with a rich heritage of providing comprehensive financial,
                taxation, and advisory services. With a team of over 100 qualified professionals, we serve
                clients across diverse industries.
              </p>
              <p className="text-navy-600 leading-relaxed">
                Our firm brings together deep domain expertise across taxation, audit, company law, and
                business advisory. We combine traditional values of integrity and diligence with modern,
                technology-driven approaches to deliver exceptional service.
              </p>
            </div>

            {/* Strengths */}
            <div className="mt-8 space-y-3">
              {strengths.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={18} className="text-gold-500 mt-0.5 shrink-0" />
                  <span className="text-navy-600 text-sm">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Values */}
            <div className="mt-10 flex flex-wrap gap-4">
              {[
                { icon: Target, label: 'Precision' },
                { icon: Handshake, label: 'Integrity' },
                { icon: TrendingUp, label: 'Growth' },
              ].map((val, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2.5 bg-navy-50 rounded-xl">
                  <val.icon size={16} className="text-gold-500" />
                  <span className="text-sm font-medium text-navy-700">{val.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="group relative p-6 lg:p-8 bg-white rounded-2xl border border-navy-100 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon size={22} className="text-white" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-navy-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-navy-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

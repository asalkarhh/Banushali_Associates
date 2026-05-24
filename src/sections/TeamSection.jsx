import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Briefcase, GraduationCap } from 'lucide-react'
import team from '../data/team.json'

export default function TeamSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="team" className="py-20 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-navy-50 text-navy-700 text-sm font-medium rounded-full mb-4">
            Our Leadership
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Meet Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Expert Partners
            </span>
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Led by seasoned professionals with decades of experience in chartered accountancy and business advisory.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative bg-white rounded-2xl border border-navy-100 hover:border-navy-200 overflow-hidden hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block px-3 py-1 bg-gold-400/90 text-navy-900 text-xs font-semibold rounded-lg">
                    {member.designation}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-navy-900 font-heading font-bold text-xl mb-1">
                  {member.name}
                </h3>
                <div className="space-y-2.5 mt-4">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap size={15} className="text-gold-500 shrink-0" />
                    <span className="text-sm text-navy-600">{member.qualification}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Briefcase size={15} className="text-gold-500 shrink-0" />
                    <span className="text-sm text-navy-600">{member.experience} Experience</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Award size={15} className="text-gold-500 shrink-0" />
                    <span className="text-sm text-navy-600">{member.specialization}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-navy-500 text-sm">
            Our team includes <strong className="text-navy-700">100+ qualified professionals</strong> including
            Chartered Accountants, Company Secretaries, Lawyers, and MBA graduates.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

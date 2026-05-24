import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  ReceiptIndianRupee, FileText, FileCheck, Landmark,
  IndianRupee, ClipboardList, UserCheck, FileSpreadsheet,
  AlertTriangle, Clock, CalendarDays
} from 'lucide-react'
import dueDates from '../data/dueDates.json'

const iconMap = {
  ReceiptIndianRupee, FileText, FileCheck, Landmark,
  IndianRupee, ClipboardList, UserCheck, FileSpreadsheet
}

const statusStyles = {
  critical: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
    icon: 'text-red-500',
    label: 'Critical'
  },
  upcoming: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    icon: 'text-amber-500',
    label: 'Upcoming'
  },
}

export default function DueDateSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="py-20 lg:py-32 bg-navy-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-navy-100 text-navy-700 text-sm font-medium rounded-full mb-4">
            <CalendarDays size={14} className="inline mr-1.5 -mt-0.5" />
            Compliance Calendar
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Important{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Due Dates
            </span>
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Never miss a compliance deadline. Stay on top of all your filing requirements.
          </p>
        </motion.div>

        {/* Due Date Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {dueDates.map((item, i) => {
            const IconComponent = iconMap[item.icon]
            const style = statusStyles[item.status]
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`group p-5 rounded-2xl border ${style.border} ${style.bg} hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    {IconComponent && <IconComponent size={18} className={style.icon} />}
                  </div>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-semibold rounded-md ${style.badge}`}>
                    {item.status === 'critical' && <AlertTriangle size={10} />}
                    {item.status === 'upcoming' && <Clock size={10} />}
                    {style.label}
                  </span>
                </div>
                <span className="inline-block px-2 py-0.5 bg-white/80 text-navy-500 text-[11px] font-medium rounded mb-2">
                  {item.category}
                </span>
                <h3 className="text-navy-900 font-semibold text-sm mb-1.5">
                  {item.title}
                </h3>
                <p className="text-navy-500 text-xs leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex items-center gap-1.5 text-navy-700 font-semibold text-sm">
                  <CalendarDays size={14} className="text-gold-500" />
                  {item.dueDate}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-white rounded-2xl border border-navy-100 shadow-sm">
            <p className="text-navy-700 font-medium text-sm">
              Get due date reminders on WhatsApp
            </p>
            <a
              href="https://wa.me/912212345678?text=Hello%2C%20I%20want%20to%20subscribe%20to%20compliance%20due%20date%20reminders."
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-xl transition-colors"
            >
              Subscribe on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Calendar, ArrowRight, Tag } from 'lucide-react'
import updates from '../data/updates.json'

const categories = ['All', 'GST Updates', 'Income Tax Updates', 'MCA Circulars', 'Due Date Reminders', 'Budget Highlights']

const categoryColors = {
  'GST Updates': 'bg-blue-50 text-blue-700 border-blue-200',
  'Income Tax Updates': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'MCA Circulars': 'bg-purple-50 text-purple-700 border-purple-200',
  'Due Date Reminders': 'bg-amber-50 text-amber-700 border-amber-200',
  'Budget Highlights': 'bg-rose-50 text-rose-700 border-rose-200',
}

export default function UpdatesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? updates
    : updates.filter(u => u.category === activeCategory)

  return (
    <section id="updates" className="py-20 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 bg-navy-50 text-navy-700 text-sm font-medium rounded-full mb-4">
            Latest Updates
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Compliance{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              News & Circulars
            </span>
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Stay informed with the latest tax updates, regulatory changes, and compliance deadlines.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-navy-900 text-white shadow-lg shadow-navy-900/20'
                  : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Updates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((update, i) => (
            <motion.article
              key={update.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="group p-6 bg-white rounded-2xl border border-navy-100 hover:border-navy-200 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg border ${categoryColors[update.category] || 'bg-gray-50 text-gray-700 border-gray-200'}`}>
                  <Tag size={12} />
                  {update.category}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-navy-400">
                  <Calendar size={12} />
                  {new Date(update.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <h3 className="text-navy-900 font-semibold text-base mb-3 line-clamp-2 group-hover:text-gold-600 transition-colors">
                {update.title}
              </h3>
              <p className="text-navy-500 text-sm leading-relaxed mb-4 line-clamp-3">
                {update.summary}
              </p>
              <button className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-700 hover:text-gold-600 transition-colors group/btn">
                Read More
                <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

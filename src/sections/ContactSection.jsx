import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Building } from 'lucide-react'

const offices = [
  {
    name: 'Head Office - Mumbai',
    address: 'Office No. 401-405, Trade Centre, Bandra Kurla Complex, Bandra East, Mumbai - 400051',
    phone: '+91 22 1234 5678',
    email: 'mumbai@banushaliassociates.com',
  },
  {
    name: 'Pune Branch',
    address: '3rd Floor, Platinum Tower, FC Road, Shivajinagar, Pune - 411005',
    phone: '+91 20 2345 6789',
    email: 'pune@banushaliassociates.com',
  },
  {
    name: 'Delhi Branch',
    address: 'Suite 12A, Connaught Place, Block B, New Delhi - 110001',
    phone: '+91 11 3456 7890',
    email: 'delhi@banushaliassociates.com',
  },
]

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('This is a demo website. Form submission is not functional.')
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-navy-50 text-navy-700 text-sm font-medium rounded-full mb-4">
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            Let's{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Connect
            </span>
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Reach out for a free consultation. Our experts are ready to help you with your financial and compliance needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="p-8 bg-navy-50 rounded-2xl">
              <h3 className="font-heading text-xl font-bold text-navy-900 mb-6">Send us a Message</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 transition-all"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 mb-1.5">Service Required</label>
                  <select
                    value={formData.service}
                    onChange={e => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm text-navy-800 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 transition-all"
                  >
                    <option value="">Select a service</option>
                    <option>GST Consultancy</option>
                    <option>Income Tax</option>
                    <option>Audit & Assurance</option>
                    <option>Company Law</option>
                    <option>Business Advisory</option>
                    <option>Startup Advisory</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-navy-700 mb-1.5">Your Message</label>
                <textarea
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your requirements..."
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-navy-200 rounded-xl text-sm text-navy-800 placeholder:text-navy-300 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 transition-all resize-none"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-navy-800 to-navy-900 text-white font-semibold rounded-xl hover:from-navy-900 hover:to-navy-950 transition-all shadow-lg shadow-navy-900/20"
                >
                  <Send size={16} />
                  Send Message
                </button>
                <a
                  href="https://wa.me/912212345678?text=Hello%2C%20I%20need%20consultation%20regarding%20taxation%2Fcompliance%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-colors"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp
                </a>
              </div>
            </form>
          </motion.div>

          {/* Office Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Office Cards */}
            {offices.map((office, i) => (
              <div key={i} className="p-5 bg-navy-50 rounded-2xl border border-navy-100">
                <h4 className="font-semibold text-navy-900 text-sm mb-3 flex items-center gap-2">
                  <Building size={15} className="text-gold-500" />
                  {office.name}
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-navy-400 mt-0.5 shrink-0" />
                    <span className="text-xs text-navy-500 leading-relaxed">{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone size={14} className="text-navy-400 shrink-0" />
                    <span className="text-xs text-navy-500">{office.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail size={14} className="text-navy-400 shrink-0" />
                    <span className="text-xs text-navy-500">{office.email}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Timings */}
            <div className="p-5 bg-gradient-to-br from-navy-900 to-navy-950 rounded-2xl text-white">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Clock size={15} className="text-gold-400" />
                Office Timings
              </h4>
              <div className="space-y-2 text-sm text-white/60">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-white/80 font-medium">10:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-white/80 font-medium">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-white/80 font-medium">Closed</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-48 bg-navy-100 rounded-2xl flex items-center justify-center border border-navy-200 overflow-hidden">
              <div className="text-center">
                <MapPin size={32} className="text-navy-300 mx-auto mb-2" />
                <p className="text-sm text-navy-400 font-medium">Google Maps</p>
                <p className="text-xs text-navy-300">Interactive map placeholder</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

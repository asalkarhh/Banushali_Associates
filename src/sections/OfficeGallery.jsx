import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Building2, Users, MonitorSpeaker, Coffee, X } from 'lucide-react'

const galleryImages = [
  {
    id: 1,
    title: 'Main Office - Reception',
    category: 'Office',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 2,
    title: 'Executive Conference Room',
    category: 'Meeting Rooms',
    url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop',
    span: '',
  },
  {
    id: 3,
    title: 'Team Workspace',
    category: 'Workspace',
    url: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop',
    span: '',
  },
  {
    id: 4,
    title: 'Client Meeting Area',
    category: 'Meeting Rooms',
    url: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?w=600&h=400&fit=crop',
    span: '',
  },
  {
    id: 5,
    title: 'Partner Cabin',
    category: 'Office',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop',
    span: 'md:col-span-2',
  },
  {
    id: 6,
    title: 'Team Collaboration',
    category: 'Workspace',
    url: 'https://images.unsplash.com/photo-1552581234-26160f608093?w=600&h=400&fit=crop',
    span: '',
  },
]

export default function OfficeGallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <section id="gallery" className="py-20 lg:py-32 bg-navy-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-navy-100 text-navy-700 text-sm font-medium rounded-full mb-4">
            Our Infrastructure
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-navy-900 mb-4">
            World-Class{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-gold-600">
              Office Infrastructure
            </span>
          </h2>
          <p className="text-navy-500 text-lg max-w-2xl mx-auto">
            Modern facilities designed for excellence, collaboration, and delivering the best professional experience.
          </p>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { icon: Building2, label: '15,000+ sq ft Office Space' },
            { icon: Users, label: 'Collaborative Work Areas' },
            { icon: MonitorSpeaker, label: 'Modern IT Infrastructure' },
            { icon: Coffee, label: 'Client Lounges' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-navy-100">
              <item.icon size={20} className="text-gold-500 shrink-0" />
              <span className="text-sm text-navy-700 font-medium">{item.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-3 gap-4">
          {galleryImages.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer ${image.span}`}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover min-h-[220px] group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <span className="inline-block px-2.5 py-1 bg-gold-400/90 text-navy-900 text-xs font-medium rounded-md mb-2">
                  {image.category}
                </span>
                <p className="text-white font-medium text-sm">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors"
          >
            <X size={28} />
          </button>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            src={selectedImage.url}
            alt={selectedImage.title}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
          />
        </motion.div>
      )}
    </section>
  )
}

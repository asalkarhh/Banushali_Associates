import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export default function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(false)
  const whatsappUrl = "https://wa.me/912212345678?text=Hello%2C%20I%20need%20consultation%20regarding%20taxation%2Fcompliance%20services."

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="bg-white rounded-2xl shadow-2xl shadow-black/10 p-4 max-w-[280px] border border-navy-100"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 p-1 text-navy-400 hover:text-navy-600 transition-colors"
            >
              <X size={14} />
            </button>
            <p className="text-sm text-navy-700 font-medium mb-1">Chat with CA Expert</p>
            <p className="text-xs text-navy-500 mb-3">Get instant consultation on taxation, GST, compliance & more.</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-xl transition-colors"
            >
              Start WhatsApp Chat
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setShowTooltip(!showTooltip)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-16 h-16 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl shadow-green-500/30 flex items-center justify-center transition-colors relative"
      >
        <MessageCircle size={28} fill="currentColor" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white" />
      </motion.button>
    </div>
  )
}

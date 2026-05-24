import { Mail, Phone, MapPin, ArrowRight, Globe, Share2, ExternalLink, Link } from 'lucide-react'

const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
  </svg>
)
const TwitterIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
)
const FacebookIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)
const InstagramIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size || 16} height={props.size || 16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const services = [
  'GST Consultancy', 'Income Tax', 'Audit & Assurance', 'Company Law',
  'Business Advisory', 'International Taxation', 'Startup Advisory', 'ROC Compliance'
]

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Our Services', href: '#services' },
  { label: 'Latest Updates', href: '#updates' },
  { label: 'Our Team', href: '#team' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Office Gallery', href: '#gallery' },
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 bg-gradient-to-br from-gold-400 to-gold-500 rounded-xl flex items-center justify-center">
                <span className="text-navy-950 font-heading font-bold text-lg">B</span>
              </div>
              <div>
                <div className="font-heading text-white font-bold text-lg leading-tight">Banushali</div>
                <div className="text-[10px] text-white/40 tracking-[0.2em] uppercase">& Associates</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              A premier Chartered Accountancy firm providing comprehensive financial, taxation,
              and business advisory services since 1983.
            </p>
            <div className="flex gap-3">
              {[LinkedinIcon, TwitterIcon, FacebookIcon, InstagramIcon].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-gold-400/20 hover:text-gold-400 transition-all text-white/40"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/40 text-sm hover:text-gold-400 transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Our Services</h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-white/40 text-sm hover:text-gold-400 transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5">Contact Info</h4>
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="text-gold-400 mt-0.5 shrink-0" />
                <span className="text-white/40 text-sm">BKC, Bandra East, Mumbai - 400051</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={14} className="text-gold-400 shrink-0" />
                <span className="text-white/40 text-sm">+91 22 1234 5678</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={14} className="text-gold-400 shrink-0" />
                <span className="text-white/40 text-sm">info@banushaliassociates.com</span>
              </div>
            </div>

            {/* Newsletter */}
            <h4 className="text-white font-semibold text-sm mb-3">Newsletter</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-gold-400/50"
              />
              <button className="px-4 py-2.5 bg-gold-400 text-navy-950 rounded-xl hover:bg-gold-300 transition-colors">
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Banushali & Associates, Chartered Accountants. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-white/30 text-xs">
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-gold-400 transition-colors">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

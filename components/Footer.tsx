'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socials = [
    {
      name: 'Instagram',
      href: 'https://instagram.com/',
      icon: (
        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm8.5 2h-8.5A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4Zm.25 2.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/',
      icon: (
        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com/',
      icon: (
        <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.9h2.54V9.86c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.9h-2.3V22c4.78-.75 8.44-4.91 8.44-9.93z" />
        </svg>
      ),
    },
  ]

  return (
    <footer className="relative bg-white/70 backdrop-blur-lg border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            {/* ✅ Logo forced to LEFT */}
            <div className="flex items-start justify-start mb-4">
              <div className="relative w-52 h-16 sm:w-60 sm:h-20">
                <Image
                  src="/logo isparx.png"
                  alt="iSparx Infotech"
                  fill
                  priority
                  className="object-contain object-left"
                />
              </div>
            </div>

            <p className="text-slate-600 mb-4 max-w-md">
              Empowering businesses with innovative IT solutions and modern technology.
              We transform ideas into digital reality.
            </p>

            {/* Socials */}
            <div className="flex items-center justify-start space-x-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-blue-500/10 transition-all duration-300"
                  aria-label={s.name}
                  title={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 text-slate-900">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-slate-600 hover:text-primary-700 transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-600 hover:text-primary-700 transition-colors duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-600 hover:text-primary-700 transition-colors duration-300">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/career" className="text-slate-600 hover:text-primary-700 transition-colors duration-300">
                  Career
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-600 hover:text-primary-700 transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-4 text-slate-900">Contact</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start space-x-2">
                <svg className="w-5 h-5 mt-1 flex-shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                </svg>
                <span>
                  Office no. 203/204, Ground Floor, The RaghuLeela Mall, Kandivali West, Mumbai – 400067,
                  Maharashtra, India.
                </span>
              </li>

              <li className="flex items-center space-x-2">
                <svg className="w-5 h-5 flex-shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 0 0 2.22 0L21 8M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2z" />
                </svg>
                <a className="hover:text-primary-700 transition-colors" href="mailto:isparxinfotech@gmail.com">
                  isparxinfotech@gmail.com
                </a>
              </li>

              <li className="flex items-center space-x-2">
                <svg className="w-5 h-5 flex-shrink-0 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 0 1 2-2h3.28a1 1 0 0 1 .948.684l1.498 4.493a1 1 0 0 1-.502 1.21l-2.257 1.13a11.042 11.042 0 0 0 5.516 5.516l1.13-2.257a1 1 0 0 1 1.21-.502l4.493 1.498a1 1 0 0 1 .684.949V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a className="hover:text-primary-700 transition-colors" href="tel:+919223503509">
                  +91 92235 03509
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 mt-8 pt-8 text-center text-slate-500">
          <p>&copy; {currentYear} iSparx Infotech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

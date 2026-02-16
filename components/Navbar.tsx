'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [showNav, setShowNav] = useState(true)

  const pathname = usePathname()

  const stopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastYRef = useRef(0)
  const lastDirRef = useRef<'up' | 'down'>('up')

  useEffect(() => {
    lastYRef.current = window.scrollY

    const handleScroll = () => {
      const y = window.scrollY
      const atTop = y <= 20

      setIsScrolled(y > 20)

      if (atTop) {
        setShowNav(true)
        lastYRef.current = y
        lastDirRef.current = 'up'
        if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
        return
      }

      const prevY = lastYRef.current
      if (y > prevY) lastDirRef.current = 'down'
      if (y < prevY) lastDirRef.current = 'up'
      lastYRef.current = y

      // while scrolling => visible
      setShowNav(true)

      // stop scrolling => hide only if last direction was down
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
      stopTimerRef.current = setTimeout(() => {
        if (window.scrollY > 20 && lastDirRef.current === 'down') {
          setShowNav(false)
        }
      }, 180)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (stopTimerRef.current) clearTimeout(stopTimerRef.current)
    }
  }, [])

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Products', href: '/products' },
    { name: 'Career', href: '/career' },
    { name: 'Contact Us', href: '/contact' },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname?.startsWith(href)
  }

  // ✅ remove Contact from normal links, because it will be rendered as button
  const navLinks = navItems.filter((i) => i.href !== '/contact')

  return (
    <AnimatePresence>
      {showNav && (
        <motion.nav
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -120, opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`fixed w-full z-50 transition-all duration-300 ${
            isScrolled ? 'glass-effect shadow-lg py-4' : 'bg-transparent py-6'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center">
              {/* Logo */}
              <Link href="/" className="flex items-center">
                <div className="relative h-16 w-56 sm:w-64 md:w-72 overflow-hidden">
                  <Image src="/logo%20isparx.png" alt="Isparx logo" fill className="object-contain" priority />
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navLinks.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`transition-colors duration-300 relative group ${
                        active ? 'text-slate-900 font-semibold' : 'text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {item.name}
                      <span
                        className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300 ${
                          active ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                    </Link>
                  )
                })}

                {/* ✅ Contact as button (same as old Get Started) */}
                <Link
                  href="/contact"
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25"
                >
                  Contact
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-slate-900 focus:outline-none"
                aria-label="Toggle menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
                </svg>
              </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="md:hidden mt-4 glass-effect rounded-2xl p-6"
                >
                  <div className="flex flex-col space-y-4">
                    {navLinks.map((item) => {
                      const active = isActive(item.href)
                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={`transition-colors duration-300 py-2 ${
                            active ? 'text-slate-900 font-semibold' : 'text-slate-700 hover:text-slate-900'
                          }`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      )
                    })}

                    {/* ✅ Contact as button in mobile */}
                    <Link
                      href="/contact"
                      className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold text-center"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

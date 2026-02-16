'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect } from 'react'

export default function Products() {
  // ✅ on load, if URL has a hash (#data-kavach / #onsspro), scroll smoothly
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return

    const id = hash.replace('#', '')
    // small delay so layout is ready
    setTimeout(() => {
      const el = document.getElementById(id)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 150)
  }, [])

  const products = [
    {
      name: 'Data Kavach',
      // ✅ keep your existing slug if you want (not used for scroll now)
      slug: 'datakavach',
      // ✅ IMPORTANT: this is the ID used for /products#data-kavach
      sectionId: 'data-kavach',
      logo: '/datakavach logo.png',
      exploreUrl: 'https://datakavach.in',
      tagline: 'One Platform, Complete Data Protection',
      description:
        'Data Kavach is a cloud backup solution that stores your data securely on Google Drive, OneDrive, or AWS S3 with automated backups, strong security, and fast recovery.',
      longDescription:
        'Data Kavach is built for individuals and businesses who want full control over where their data is stored. It automates backup and restore, supports major cloud providers, and ensures your data stays protected with enterprise-grade security.',
      features: [
        { icon: '🔄', title: 'Automated Backup & Restore', desc: 'Set schedules and restore to user-defined locations anytime' },
        { icon: '🔐', title: '2FA + Enterprise Security', desc: 'Two-Factor Authentication and strong access controls' },
        { icon: '☁️', title: 'Cloud Flexibility', desc: 'Backup to Google Drive, OneDrive, or AWS S3 (your choice)' },
        { icon: '⚡', title: 'Fast Recovery', desc: 'File-level and full system image recovery in minutes' },
        { icon: '🧩', title: 'Simple UI', desc: 'Easy to use even for non-technical users' },
        { icon: '🛡️', title: 'Reliable Protection', desc: 'Secure, reliable, and flexible for modern teams' },
      ],
      useCases: [
        'Laptop/Desktop file backup for employees',
        'Business continuity & disaster recovery',
        'Protection against accidental deletion & corruption',
        'Secure backup for compliance and audits',
        'Quick recovery after system failures',
      ],
      pricing: {
        starter: '₹6,999/year',
        professional: '₹19,999/year',
        enterprise: '₹29,999/year',
      },
      gradient: 'from-sky-500 to-blue-600',
    },
    {
      name: 'ONSSPro',
      slug: 'onsspro',
      // ✅ IMPORTANT: this is the ID used for /products#onsspro
      sectionId: 'onsspro',
      logo: '/onsspro logo.png',
      exploreUrl: 'https://example.com/onsspro', // ✅ replace with your real ONSSPro link
      tagline: 'Real-Time Field Team Location Tracking',
      description:
        'ONSSPro is a real-time employee location tracking system for banks and financial services, helping monitor field staff and improve accountability and efficiency.',
      longDescription:
        'Designed for field operations, ONSSPro enables real-time tracking, visit history, and movement logs to ensure staff accountability. It helps managers streamline operations, improve transparency, and make faster decisions with accurate location insights.',
      features: [
        { icon: '📍', title: 'Real-Time Tracking', desc: 'Track field staff location live with accurate updates' },
        { icon: '🗓️', title: 'Attendance & Visit Logs', desc: 'Maintain daily attendance, visits, and route history' },
        { icon: '🧭', title: 'Movement History', desc: 'View location trail and time spent at each location' },
        { icon: '🚨', title: 'Geo-Fencing Alerts', desc: 'Alerts when staff enters/leaves assigned areas' },
        { icon: '👥', title: 'Role-Based Access', desc: 'Admins, managers, and teams get controlled access' },
        { icon: '📈', title: 'Operational Efficiency', desc: 'Improve productivity and accountability for field teams' },
      ],
      useCases: [
        'Bank field staff & relationship managers',
        'Collection agents and on-ground verification teams',
        'Sales teams with territory coverage',
        'Audit trail for compliance and tracking',
        'Workforce monitoring for multi-location operations',
      ],
      pricing: {
        starter: 'Custom',
        professional: 'Custom',
        enterprise: 'Custom',
      },
      gradient: 'from-violet-500 to-pink-600',
    },
  ]

  const testimonials = [
    {
      company: 'Finance Services Partner',
      person: 'Operations Manager',
      quote:
        'ONSSPro improved field staff accountability and helped us track visits and movement history efficiently across multiple locations.',
      product: 'ONSSPro',
    },
    {
      company: 'SME IT Client',
      person: 'IT Administrator',
      quote:
        'Data Kavach made backup effortless. Automated schedules and quick recovery saved us from data loss and reduced downtime.',
      product: 'Data Kavach',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center particle-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-slate-900">
              Our <span className="gradient-text">Products</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto">
              Two smart products built with modern tech to solve real business problems
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      {products.map((product, index) => (
        <section
          key={index}
          id={product.sectionId} // ✅ THIS enables /products#data-kavach and /products#onsspro
          className={`section-container ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={index % 2 === 1 ? 'lg:order-2' : ''}
            >
              <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${product.gradient} text-white text-sm font-semibold mb-4`}>
                Featured Product
              </div>

              {/* Product Logo + Name */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-14 h-14 rounded-2xl bg-white/70 border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
                  <Image src={product.logo} alt={`${product.name} logo`} fill className="object-contain p-2" />
                </div>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-slate-900">{product.name}</h2>
              </div>

              <p className="text-2xl text-primary-700 mb-6">{product.tagline}</p>

              <p className="text-slate-700 text-lg mb-6 leading-relaxed">{product.description}</p>
              <p className="text-slate-600 mb-8 leading-relaxed">{product.longDescription}</p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className={`px-8 py-4 rounded-full bg-gradient-to-r ${product.gradient} text-white font-semibold hover:scale-105 transition-all duration-300 shadow-lg`}
                >
                  Request Demo
                </Link>

                {/* Explore Button */}
                <a href={product.exploreUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Explore {product.name} →
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={index % 2 === 1 ? 'lg:order-1' : ''}
            >
              <div className="glass-effect p-8 rounded-3xl relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${product.gradient} rounded-full blur-3xl opacity-20`}></div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-display font-bold mb-6 text-slate-900">Key Features</h3>

                  <div className="grid gap-4">
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-start space-x-3 p-3 rounded-xl hover:bg-slate-900/5 transition-colors duration-300"
                      >
                        <div className="text-3xl flex-shrink-0">{feature.icon}</div>
                        <div>
                          <div className="font-semibold mb-1 text-slate-900">{feature.title}</div>
                          <div className="text-sm text-slate-600">{feature.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Use Cases & Pricing */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-effect p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-display font-bold mb-6 text-slate-900">Use Cases</h3>
              <ul className="space-y-3">
                {product.useCases.map((useCase, idx) => (
                  <li key={idx} className="flex items-center space-x-3">
                    <svg className="w-5 h-5 text-primary-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-700">{useCase}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-effect p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-display font-bold mb-6 text-slate-900">Pricing</h3>

              <div className="space-y-4">
                <div className="p-4 bg-slate-900/5 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-800">Starter</span>
                    <span className="text-2xl font-bold gradient-text">{product.pricing.starter}</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-900/5 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-800">Professional</span>
                    <span className="text-2xl font-bold gradient-text">{product.pricing.professional}</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-900/5 rounded-xl border border-slate-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-800">Enterprise</span>
                    <span className="text-2xl font-bold gradient-text">{product.pricing.enterprise}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 mt-4">* Contact us for plan details and a custom quote.</p>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Testimonials */}
      <section className="section-container bg-gradient-to-b from-slate-50 to-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            What Our <span className="gradient-text">Customers Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="glass-effect p-8 rounded-3xl"
            >
              <div className="text-5xl text-primary-600 mb-4">"</div>

              <p className="text-slate-700 text-lg mb-6 leading-relaxed">{testimonial.quote}</p>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-xl font-bold text-white">
                  {testimonial.person.split(' ')[0][0]}
                </div>

                <div>
                  <div className="font-semibold text-slate-900">{testimonial.person}</div>
                  <div className="text-sm text-slate-600">{testimonial.company}</div>
                </div>
              </div>

              <div className="mt-4 inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full border border-primary-200">
                {testimonial.product}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container bg-gradient-to-br from-primary-50/60 to-blue-50/60">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto glass-effect p-12 rounded-3xl"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">
            Ready to <span className="gradient-text">Get Started?</span>
          </h2>
          <p className="text-xl text-slate-600 mb-8">Schedule a demo to see how our products can help your business</p>
          <Link href="/contact" className="btn-primary text-lg px-12 py-5">
            Schedule a Demo
          </Link>
        </motion.div>
      </section>
    </div>
  )
}

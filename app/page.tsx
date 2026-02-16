'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const clients = [
    { name: 'AWS', logoSrc: '/aws.png' },
    { name: 'InnovateLabs', logoSrc: '/d1e49ca07e951432c376d21f1d9c5d50.png' },
    { name: 'DataFlow', logoSrc: '/Untitled design (22).png' },
    { name: 'CloudNine', logoSrc: '/Untitled design (23).png' },
    { name: 'SmartSys', logoSrc: '/Fortinet-Logo.wine.svg' },
  ]

  const ourClients = [
    { name: 'Client 1', logoSrc: '/b1.png' },
    { name: 'Client 2', logoSrc: '/b2.png' },
    { name: 'Client 3', logoSrc: '/b3.png' },
    { name: 'Client 4', logoSrc: '/b4.png' },
    { name: 'Client 5', logoSrc: '/b5.png' },
    { name: 'Client 6', logoSrc: '/b6.png' },
    { name: 'Client 7', logoSrc: '/b7.png' },
    { name: 'Client 8', logoSrc: '/b8.png' },
    { name: 'Client 9', logoSrc: '/b9.png' },
    { name: 'Client 10', logoSrc: '/b10.png' },
    { name: 'Client 11', logoSrc: '/b11.png' },
    { name: 'Client 12', logoSrc: '/b12.png' },
    { name: 'Client 13', logoSrc: '/b13.png' },
    { name: 'Client 14', logoSrc: '/b14.png' },
    { name: 'Client 15', logoSrc: '/b15.png' },
    { name: 'Client 16', logoSrc: '/b16.png' },
  ]

  const solutions = [
    { icon: '☁️', title: 'Cloud Solutions', description: 'Scalable cloud infrastructure and migration services for modern enterprises.' },
    { icon: '🤖', title: 'AI & Machine Learning', description: 'Intelligent automation and data-driven insights to power your business growth.' },
    { icon: '💻', title: 'Web Development', description: 'Modern, fast, and responsive websites and web apps built for performance, security, and scalability.' },
    { icon: '🎨', title: 'UI/UX Design', description: 'User-focused interfaces and experiences that improve usability, engagement, and conversions.' },
    { icon: '📱', title: 'Mobile Development', description: 'Native and cross-platform mobile applications that engage your users.' },
    { icon: '🚀', title: 'Digital Transformation', description: 'Transform your business with cutting-edge digital solutions and automation strategies.' },
  ]

  const products = [
    {
      slug: 'data-kavach',
      name: 'Data Kavach',
      tagline: 'One Platform, Complete Data Protection',
      description:
        'Data Kavach is a cloud backup solution that stores your data securely on Google Drive, OneDrive, or AWS S3 with automated backups, strong security, and fast recovery.',
      features: [
        'Automated Backup & Restore (User-defined locations)',
        'Two-Factor Authentication (2FA) + Enterprise Security',
        'Google Drive / OneDrive / AWS S3 Support',
        'Fast Recovery (File-level + Full System Image)',
        'Secure, Reliable (99.99% uptime) & Flexible',
      ],
      gradient: 'from-sky-500 to-blue-600',
    },
    {
      slug: 'onsspro',
      name: 'ONSSPro',
      tagline: 'Real-Time Field Team Location Tracking',
      description:
        'ONSSPro is a real-time employee location tracking system for banks and financial services, helping monitor field staff and improve accountability and efficiency.',
      features: [
        'Real-Time Location Tracking for Field Staff',
        'Attendance, Visit Logs & Movement History',
        'Geo-Fencing Alerts for Assigned Areas',
        'Role-Based Access for Admins & Managers',
        'Improves Accountability & Operational Efficiency',
      ],
      gradient: 'from-violet-500 to-pink-600',
    },
  ]

  // ✅ homepage team (names + role only)
  const team = [
    { name: 'Pushkar Pandey', role: 'Senior Developer' },
    { name: 'Vidip Kumar', role: 'Product Manager' },
    { name: 'Prasanna Mahajan', role: 'Fullstack Developer' },
    { name: 'Bhumika Dhande', role: 'Cloud Engineer' },
  ]

  const faqs = [
    {
      question: 'What industries do you serve?',
      answer:
        'We serve a wide range of industries including healthcare, finance, e-commerce, education, manufacturing, and technology startups. Our solutions are customizable to meet specific industry requirements.',
    },
    {
      question: 'How long does a typical project take?',
      answer:
        'Project timelines vary based on complexity and scope. A simple web application might take 6-8 weeks, while enterprise solutions can take 3-6 months. We provide detailed timelines during the consultation phase.',
    },
    {
      question: 'Do you provide ongoing support?',
      answer:
        'Yes! We offer comprehensive support and maintenance packages. Our team provides 24/7 monitoring, regular updates, bug fixes, and feature enhancements to ensure your solution runs smoothly.',
    },
    {
      question: 'What is your development process?',
      answer:
        'We follow an agile methodology with sprints, regular client communication, and iterative development. This includes discovery, design, development, testing, deployment, and ongoing optimization phases.',
    },
    {
      question: 'Can you integrate with existing systems?',
      answer:
        'Absolutely! We specialize in system integration and can seamlessly connect our solutions with your existing software, databases, and third-party services using APIs and modern integration patterns.',
    },
  ]

  const marqueeItems = [...ourClients, ...ourClients]

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center particle-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50"></div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-violet-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div
          className="absolute top-40 right-10 w-72 h-72 bg-sky-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"
          style={{ animationDelay: '4s' }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-block mb-4 px-4 py-2 glass-effect rounded-full">
              <span className="text-primary-700 font-semibold">🚀 Innovation Meets Excellence</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 text-slate-900">
              You Think
              <span className="block gradient-text mt-2">We Make</span>
            </h1>

            <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto">
              Empowering Digital Innovation with Scalable IT Solutions
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact" className="btn-primary">
                Start Your Project
              </Link>
              <Link href="/products" className="btn-secondary">
                Explore Products
              </Link>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: '100+', label: 'Projects Delivered' },
                { number: '98%', label: 'Client Satisfaction' },
                { number: '20+', label: 'Team Members' },
                { number: '3+', label: 'Industry Presence' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 * index, duration: 0.5 }}
                  className="glass-effect p-6 rounded-2xl"
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-slate-600 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-primary-400 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-primary-500 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="section-container bg-gradient-to-b from-white to-slate-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            About <span className="gradient-text"> isparx</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-5xl mx-auto">
            We are an end-to-end IT service provider helping businesses grow using modern technologies. Our team blends
            young talent and experienced programmers, delivering complete support from planning and implementation to
            deployment and after-service, with a strong focus on customer satisfaction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-effect p-8 rounded-3xl">
              <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">Our Mission</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Our mission is to deliver innovative IT solutions that help businesses expand their reach and succeed
                digitally. We focus on client satisfaction through transparent communication, timely delivery, and
                dependable after-service support.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-primary-50 rounded-xl border border-primary-200">
                  <div className="text-3xl mb-2">🎯</div>
                  <div className="font-semibold text-slate-900">Innovation First</div>
                </div>
                <div className="p-4 bg-violet-50 rounded-xl border border-violet-200">
                  <div className="text-3xl mb-2">⚡</div>
                  <div className="font-semibold text-slate-900">Agile Delivery</div>
                </div>
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="text-3xl mb-2">🤝</div>
                  <div className="font-semibold text-slate-900">Client Success</div>
                </div>
                <div className="p-4 bg-pink-50 rounded-xl border border-pink-200">
                  <div className="text-3xl mb-2">🌟</div>
                  <div className="font-semibold text-slate-900">Excellence</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="glass-effect p-8 rounded-3xl">
              <h3 className="text-3xl font-display font-bold mb-6 text-slate-900">Why Choose Us</h3>
              <ul className="space-y-4">
                {[
                  'Expert team with 15+ years of industry experience',
                  'Cutting-edge technology stack and methodologies',
                  'Proven track record with 100+ successful projects',
                  '24/7 dedicated support and maintenance',
                  'Transparent communication and agile processes',
                  'Competitive pricing with flexible engagement models',
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="section-container bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="text-xl text-slate-600">Partnering with innovative companies worldwide</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-6 rounded-2xl flex items-center justify-center min-h-[110px] hover:bg-blue-500/5 transition-all duration-300 card-hover"
            >
              <div className="relative w-full h-20 sm:h-24">
                <Image src={client.logoSrc} alt={`${client.name} logo`} fill className="object-contain scale-110" priority={index < 2} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="section-container bg-gradient-to-b from-slate-50 to-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">Comprehensive technology solutions tailored to your business needs</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-8 rounded-3xl card-hover group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{solution.icon}</div>
              <h3 className="text-2xl font-display font-bold mb-3 text-slate-900">{solution.title}</h3>
              <p className="text-slate-600">{solution.description}</p>
            </motion.div>
          ))}
        </div>

        {/* View All → Services Page */}
        <div className="mt-10 flex justify-center">
          <Link href="/services" className="btn-secondary">
            View All →
          </Link>
        </div>
      </section>

      {/* Products Section */}
      <section className="section-container bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">Two smart products built with modern tech to solve real business problems.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="glass-effect p-8 rounded-3xl card-hover overflow-hidden relative"
            >
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${product.gradient} rounded-full blur-3xl opacity-15`}></div>

              <div className="relative z-10">
                <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${product.gradient} text-white text-sm font-semibold mb-4`}>
                  Featured Product
                </div>

                <h3 className="text-3xl font-display font-bold mb-2 text-slate-900">{product.name}</h3>
                <p className="text-primary-700 text-lg mb-4">{product.tagline}</p>
                <p className="text-slate-600 mb-6">{product.description}</p>

                <div className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-slate-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/products#${product.slug}`}
                  className={`inline-block px-6 py-3 rounded-full bg-gradient-to-r ${product.gradient} text-white font-semibold hover:scale-105 transition-transform duration-300`}
                >
                  Learn More →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="section-container bg-gradient-to-b from-white to-slate-50">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Meet Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">Talented individuals driving innovation and excellence</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-6 rounded-3xl card-hover text-center"
            >
              <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-2xl font-bold text-white">
                {member.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <h3 className="text-xl font-display font-bold mb-1 text-slate-900">{member.name}</h3>
              <p className="text-primary-700 text-sm">{member.role}</p>
            </motion.div>
          ))}
        </div>

        {/* ✅ UPDATED: go to About page and scroll to Team */}
        <div className="mt-10 flex justify-center">
          <Link href="/about#team" className="btn-secondary">
            View All →
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-container bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-slate-600">Everything you need to know about our services</p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-blue-500/5 transition-colors duration-300"
              >
                <span className="font-display font-semibold text-lg pr-8 text-slate-900">{faq.question}</span>
                <svg
                  className={`w-6 h-6 text-primary-600 flex-shrink-0 transition-transform duration-300 ${
                    openFaq === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openFaq === index && (
                <div className="px-6 pb-6">
                  <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container bg-gradient-to-br from-primary-50/60 to-blue-50/60 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/8 to-blue-500/8"></div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-slate-900">
            Ready to Transform Your <span className="gradient-text">Business?</span>
          </h2>
          <p className="text-xl text-slate-600 mb-12">
            Let&apos;s discuss how our solutions can help you achieve your goals. Get in touch with our team today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary text-lg px-12 py-5">
              Get Started Now
            </Link>
            <Link href="/services" className="btn-secondary text-lg px-12 py-5">
              View All Services
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Our Clients */}
      <section className="section-container bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
        <div className="absolute -top-24 -left-20 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-20 w-72 h-72 bg-violet-400/20 rounded-full blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Clients</span>
          </h2>
          <p className="text-xl text-slate-600">Trusted by businesses across industries</p>
        </motion.div>

        <div className="relative overflow-hidden rounded-3xl p-2">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-slate-50 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-slate-50 to-transparent z-10" />

          <div className="marquee">
            <div className="marquee__track">
              {marqueeItems.map((c, idx) => (
                <div
                  key={idx}
                  className="group flex items-center justify-center min-w-[240px] h-[120px]
                             rounded-2xl border border-white/40 bg-white/60 backdrop-blur-md shadow-sm
                             hover:shadow-md hover:scale-[1.02] transition-all duration-300"
                >
                  <div className="relative w-[200px] h-[90px] px-3">
                    <Image src={c.logoSrc} alt={`${c.name} logo`} fill className="object-contain scale-125 group-hover:scale-[1.32] transition-transform duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-500 text-center mt-6 relative z-10">Hover to pause</p>

        <style jsx>{`
          .marquee {
            overflow: hidden;
            width: 100%;
          }
          .marquee__track {
            display: flex;
            gap: 1.5rem;
            width: max-content;
            animation: marquee 30s linear infinite;
          }
          .marquee:hover .marquee__track {
            animation-play-state: paused;
          }
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }
        `}</style>
      </section>
    </div>
  )
}

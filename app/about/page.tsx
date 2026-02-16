'use client'

import { motion } from 'framer-motion'

export default function About() {
  const values = [
    { icon: '🎯', title: 'Innovation', description: 'We constantly push boundaries and explore new technologies to deliver cutting-edge solutions.' },
    { icon: '🤝', title: 'Integrity', description: 'We maintain the highest standards of honesty and transparency in all our interactions.' },
    { icon: '⚡', title: 'Excellence', description: 'We are committed to delivering exceptional quality in every project we undertake.' },
    { icon: '🌱', title: 'Growth', description: 'We invest in continuous learning and development for our team and clients.' },
  ]

  const journey = [
    {
      year: '2020 - 2021',
      title: 'Foundation & Early Growth',
      points: [
        "Establishing the company's vision, mission, and core values",
        'Building the initial team and infrastructure',
        'Securing early clients and projects',
      ],
    },
    {
      year: '2022',
      title: 'Expansion & Recognition',
      points: [
        'Expanding service offerings based on market demand',
        'Garnering recognition through successful projects and client satisfaction',
      ],
    },
    {
      year: '2023',
      title: 'Partnerships & Innovation',
      points: [
        'Forming strategic partnerships with key industry players',
        'Investing in research and development to stay ahead of industry trends',
      ],
    },
    {
      year: '2024',
      title: 'Diversification & Process Excellence',
      points: [
        'Diversifying service portfolio to cater to emerging market needs',
        'Innovating processes and technologies to enhance service delivery',
      ],
    },
    {
      year: '2025',
      title: 'Product Focus & Scale',
      points: [
        'Strengthening product portfolio and refining platforms for wider adoption',
        'Scaling delivery with improved frameworks, automation, and quality processes',
        'Expanding client base across multiple industry verticals',
      ],
    },
    {
      year: '2026 (Ongoing)',
      title: 'Continuous Growth & Future-Ready Delivery',
      points: [
        'Building advanced solutions in cloud, AI, and modern web technologies',
        'Enhancing security, compliance, and reliability across all offerings',
        'Growing the team and partnerships to deliver faster and smarter outcomes',
      ],
    },
  ]

  const team = [
    { name: 'Pushkar Pandey', role: 'Senior Developer' },
    { name: 'Vidip Kumar', role: 'Product Manager' },
    { name: 'Prasanna Mahajan', role: 'Fullstack Developer' },
    { name: 'Bhumika Dhande', role: 'Cloud Engineer' },
    { name: 'Aniket Chavan', role: 'Hardware Engineer' },
    { name: 'Pakshal Chandan', role: 'Frontend Developer' },
    { name: 'Nilesh Bagrao', role: 'Web Developer' },
    { name: 'Divya Punna', role: 'Python Developer' },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center particle-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-slate-900">
              About <span className="gradient-text">iSparx</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto">
              Building digital solutions that help businesses grow, scale, and stay future-ready.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-container bg-white">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-slate-900">
              Our <span className="gradient-text">Story</span>
            </h2>

            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>iSparx Infotech is a dynamic IT startup committed to transforming ideas into digital reality.</p>
              <p>
                Founded in 2020, our journey began with a vision to bridge innovation gaps through cutting-edge
                technology solutions.
              </p>
              <p>Over the past 3+ years, we have been dedicated to creating impactful software and digital experiences.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-effect p-8 rounded-3xl"
          >
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '3+ Years', label: 'Industry Presence' },
                { number: '100+', label: 'Projects Delivered' },
                { number: '20+', label: 'Team Members' },
                { number: '98%', label: 'Client Satisfaction' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl border border-slate-200"
                >
                  <div className="text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-slate-600 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-container bg-gradient-to-b from-slate-50 to-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Values</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">The principles that guide everything we do</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-8 rounded-3xl card-hover text-center"
            >
              <div className="text-6xl mb-4">{value.icon}</div>
              <h3 className="text-2xl font-display font-bold mb-3 text-slate-900">{value.title}</h3>
              <p className="text-slate-600">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Journey Section */}
      <section className="section-container bg-white relative overflow-hidden">
        <div className="absolute -top-24 left-10 w-80 h-80 bg-sky-400/15 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 right-10 w-80 h-80 bg-violet-400/15 rounded-full blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-slate-600">How we grew year by year</p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary-200 via-primary-300/60 to-primary-200 hidden md:block" />

          <div className="space-y-10">
            {journey.map((item, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="relative"
                >
                  <div className="hidden md:block absolute left-1/2 top-8 w-4 h-4 bg-primary-500 rounded-full -translate-x-1/2 glow-effect" />

                  <div className="md:grid md:grid-cols-2 md:gap-10 items-start">
                    <div className={isLeft ? 'md:pr-10 md:text-right' : 'md:col-start-2 md:pl-10 md:text-left'}>
                      <div className="inline-block px-4 py-2 rounded-full bg-primary-50 border border-primary-200 text-primary-700 font-semibold">
                        {item.year}
                      </div>
                      <h3 className="text-2xl font-display font-bold mt-4 text-slate-900">{item.title}</h3>

                      <div className="mt-4 glass-effect rounded-2xl p-6">
                        <ul className="space-y-3 text-slate-600 text-left">
                          {item.points.map((p, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="mt-1 w-2.5 h-2.5 rounded-full bg-primary-500 flex-shrink-0" />
                              <span className="text-left">{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className={`${isLeft ? 'hidden md:block' : 'hidden md:block md:col-start-1'}`} />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ✅ Team Section (anchor target) */}
      <section id="team" className="section-container bg-gradient-to-b from-slate-50 to-white scroll-mt-28">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A team of passionate professionals driving innovation and delivery excellence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="glass-effect p-6 rounded-3xl card-hover text-center"
            >
              <h3 className="text-xl font-display font-bold mb-2 text-slate-900">{member.name}</h3>
              <p className="text-primary-700 text-sm font-semibold">{member.role}</p>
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
            Join Us on Our <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            We&apos;re always looking for talented individuals and exciting partnerships
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/career" className="btn-primary">
              View Careers
            </a>
            <a href="/contact" className="btn-secondary">
              Partner With Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

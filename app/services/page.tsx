'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Services() {
  const services = [

     {
      icon: '☁️',
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services powered by AWS, Azure, and Google Cloud.',
      features: [
        'Cloud migration & strategy',
        'Infrastructure as Code',
        'DevOps & CI/CD pipelines',
        'Cloud security & compliance',
      ],
      gradient: 'from-blue-500 to-purple-600',
    },
    {
      icon: '🤖',
      title: 'AI & Machine Learning',
      description: 'Intelligent automation and data-driven insights powered by artificial intelligence.',
      features: [
        'Predictive analytics',
        'Natural language processing',
        'Computer vision solutions',
        'ML model development',
      ],
      gradient: 'from-pink-500 to-rose-600',
    },


    {
      icon: '💻',
      title: 'Custom Software Development',
      description: 'Tailored software solutions built from the ground up to meet your unique business requirements.',
      features: [
        'Full-stack web applications',
        'Enterprise software systems',
        'Legacy system modernization',
        'API development & integration',
      ],
      gradient: 'from-cyan-500 to-blue-600',
    },
   
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android that engage your users.',
      features: [
        'iOS & Android native apps',
        'React Native development',
        'Flutter applications',
        'Mobile UI/UX design',
      ],
      gradient: 'from-purple-500 to-pink-600',
    },
    
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user experiences that delight customers and drive engagement.',
      features: [
        'User research & testing',
        'Wireframing & prototyping',
        'Visual design systems',
        'Responsive web design',
      ],
      gradient: 'from-rose-500 to-orange-600',
    },
    {
      icon: '🔒',
      title: 'Cybersecurity',
      description: 'Comprehensive security solutions to protect your digital assets and ensure compliance.',
      features: [
        'Security audits & testing',
        'Penetration testing',
        'Compliance management',
        'Incident response',
      ],
      gradient: 'from-orange-500 to-amber-600',
    },
    {
      icon: '📊',
      title: 'Data Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics and visualization.',
      features: [
        'Business intelligence',
        'Data warehousing',
        'Real-time analytics',
        'Custom dashboards',
      ],
      gradient: 'from-amber-500 to-yellow-600',
    },
    {
      icon: '🌐',
      title: 'Digital Transformation',
      description: 'End-to-end digital transformation consulting to modernize your business operations.',
      features: [
        'Strategy & roadmap',
        'Process automation',
        'Change management',
        'Technology assessment',
      ],
      gradient: 'from-green-500 to-emerald-600',
    },
    {
      icon: '💡',
      title: 'IoT Solutions',
      description: 'Connect and optimize your devices with cutting-edge Internet of Things implementations.',
      features: [
        'IoT platform development',
        'Sensor integration',
        'Edge computing',
        'Real-time monitoring',
      ],
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
  icon: '🖥️',
  title: 'Hardware Solutions',
  description: 'End-to-end hardware services including supply, setup, maintenance, and on-site support for business IT.',
  features: [
    'Hardware procurement & installation',
    'Server / workstation setup',
    'Networking devices & cabling support',
    'Maintenance & troubleshooting',
  ],
  gradient: 'from-slate-600 to-gray-800',
},

  ]

  const processSteps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We start by understanding your business goals, challenges, and requirements through in-depth consultation.',
    },
    {
      number: '02',
      title: 'Planning',
      description: 'Our team creates a detailed project roadmap with timelines, milestones, and resource allocation.',
    },
    {
      number: '03',
      title: 'Design',
      description: 'We craft intuitive user experiences and create detailed technical architecture documents.',
    },
    {
      number: '04',
      title: 'Development',
      description: 'Our developers build your solution using agile methodologies with regular sprint reviews.',
    },
    {
      number: '05',
      title: 'Testing',
      description: 'Rigorous quality assurance ensures your solution is bug-free and performs optimally.',
    },
    {
      number: '06',
      title: 'Deployment',
      description: 'We launch your solution with minimal disruption and provide comprehensive training.',
    },
    {
      number: '07',
      title: 'Support',
      description: 'Ongoing maintenance, updates, and support to ensure long-term success.',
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
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto">
              Comprehensive technology solutions to power your digital transformation
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-container bg-white">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="glass-effect p-8 rounded-3xl card-hover relative overflow-hidden group"
            >
              <div
                className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${service.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
              ></div>

              <div className="relative z-10">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{service.icon}</div>
                <h3 className="text-2xl font-display font-bold mb-3 text-slate-900">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-slate-600">
                      <svg
                        className="w-4 h-4 text-primary-600 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-container bg-gradient-to-b from-slate-50 to-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Our <span className="gradient-text">Process</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">A proven methodology that delivers results</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-6 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 text-8xl font-bold text-primary-500/10 group-hover:text-primary-500/15 transition-colors duration-300">
                {step.number}
              </div>
              <div className="relative z-10">
                <div className="text-primary-700 font-bold text-3xl mb-2">{step.number}</div>
                <h3 className="text-xl font-display font-bold mb-2 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 text-sm">{step.description}</p>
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
            Ready to Get <span className="gradient-text">Started?</span>
          </h2>
          <p className="text-xl text-slate-600 mb-8">
            Let&apos;s discuss how our services can help transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">
              Request a Consultation
            </Link>
            <Link href="/products" className="btn-secondary">
              View Our Products
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

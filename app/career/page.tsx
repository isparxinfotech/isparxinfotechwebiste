'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'

export default function Career() {
  const COMPANY = 'iSparx'

  const benefits = [
    { icon: '💰', title: 'Competitive Salary', description: 'Industry-leading compensation packages' },
    { icon: '🏥', title: 'Health Insurance', description: 'Comprehensive medical, dental, and vision coverage' },
    { icon: '🏖️', title: 'Flexible PTO', description: 'Unlimited paid time off policy' },
    { icon: '🏠', title: 'Remote Work', description: 'Work from anywhere in the world' },
    // ✅ changed Learning Budget
    { icon: '🎓', title: 'Training & Certifications', description: 'Company-sponsored courses and certification support' },
    { icon: '💻', title: 'Latest Equipment', description: 'Top-tier hardware and software tools' },
    { icon: '🎯', title: 'Career Growth', description: 'Clear advancement paths and mentorship' },
    { icon: '🎉', title: 'Team Events', description: 'Regular team building and social events' },
  ]

  const openings = useMemo(
    () => [
      {
        id: 'digital-marketing',
        title: 'Digital Marketing Executive',
        department: 'Marketing',
        location: 'Mumbai / Remote',
        type: 'Full-time',
        description: `Join ${COMPANY} to plan and execute performance campaigns, strengthen brand presence, and generate qualified leads.`,
        requirements: [
          '1–3 years of experience in digital marketing (performance + organic)',
          'Hands-on with Google Ads, Meta Ads, and campaign reporting',
          'Strong understanding of SEO basics, content strategy, and analytics',
          'Good communication skills and collaboration with design/tech teams',
        ],
      },
      {
        id: 'shopify-developer',
        title: 'Shopify Developer',
        department: 'Engineering',
        location: 'Mumbai / Remote',
        type: 'Full-time',
        description: `Build and optimize Shopify storefronts for ${COMPANY} clients with fast performance and clean UI.`,
        requirements: [
          '1–3 years of Shopify development experience',
          'Strong in Liquid, HTML, CSS, JavaScript',
          'Theme customization, app integrations, and Shopify APIs',
          'Performance + SEO + responsive UI best practices',
        ],
      },
    ],
    []
  )

  const values = [
    { title: 'Innovation', description: 'We encourage creative thinking and experimentation' },
    { title: 'Collaboration', description: 'We work together to achieve great things' },
    { title: 'Growth', description: 'We invest in your professional development' },
    { title: 'Impact', description: 'Your work makes a real difference' },
  ]

  // ✅ modal form state
  const [isApplyOpen, setIsApplyOpen] = useState(false)
  const [selectedRole, setSelectedRole] = useState<string>('')

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    experience: '',
    location: '',
    portfolio: '',
    message: '',
  })

  // ✅ resume upload (required)
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const resetForm = () => {
    setForm({
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      location: '',
      portfolio: '',
      message: '',
    })
    setResumeFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    setStatus('idle')
  }

  const openApply = (roleTitle: string) => {
    setSelectedRole(roleTitle)
    setIsApplyOpen(true)
    setStatus('idle')
  }

  const closeApply = () => {
    setIsApplyOpen(false)
    resetForm()
  }

const onSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setStatus('submitting')

  try {
    if (!resumeFile) {
      setStatus('error')
      return
    }

    const fd = new FormData()
    fd.append('company', COMPANY)
    fd.append('role', selectedRole)
    fd.append('fullName', form.fullName)
    fd.append('email', form.email)
    fd.append('phone', form.phone)
    fd.append('experience', form.experience)
    fd.append('location', form.location)
    fd.append('portfolio', form.portfolio)
    fd.append('message', form.message)
    fd.append('resume', resumeFile)

    const res = await fetch('/api/career-apply', {
      method: 'POST',
      body: fd,
    })

    const data = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(data?.error || 'Failed to submit application.')

    setStatus('success')
    resetForm()

    setTimeout(() => closeApply(), 800)
  } catch (err: any) {
    setStatus('error')
  }
}


  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center particle-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-slate-900">
              Join <span className="gradient-text">{COMPANY}</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto">
              Build the future of technology with a team that values learning, ownership, and real impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-container bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Why <span className="gradient-text">{COMPANY}?</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We offer more than a job — we offer a growth-focused environment where your work creates measurable results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-6 rounded-2xl text-center"
            >
              <h3 className="text-xl font-display font-bold mb-2 gradient-text">{value.title}</h3>
              <p className="text-slate-600 text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="glass-effect p-6 rounded-2xl card-hover"
            >
              <div className="text-4xl mb-3">{benefit.icon}</div>
              <h3 className="font-display font-bold text-lg mb-2 text-slate-900">{benefit.title}</h3>
              <p className="text-slate-600 text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-container bg-gradient-to-b from-slate-50 to-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Open <span className="gradient-text">Positions</span>
          </h2>
          <p className="text-xl text-slate-600">Apply to the role that fits you best</p>
        </motion.div>

        <div className="space-y-6">
          {openings.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-8 rounded-3xl hover:bg-blue-500/5 transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full border border-primary-200">
                      {job.department}
                    </span>
                    <span className="px-3 py-1 bg-violet-100 text-violet-700 text-xs rounded-full border border-violet-200">
                      {job.type}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full border border-blue-200">
                      📍 {job.location}
                    </span>
                  </div>

                  <h3 className="text-2xl font-display font-bold mb-3 text-slate-900">{job.title}</h3>
                  <p className="text-slate-600 mb-4">{job.description}</p>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm text-slate-500">Requirements:</h4>
                    <ul className="space-y-1">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="text-sm text-slate-600 flex items-start space-x-2">
                          <svg
                            className="w-4 h-4 text-primary-600 flex-shrink-0 mt-0.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="lg:ml-6">
                  <button onClick={() => openApply(job.title)} className="btn-primary whitespace-nowrap" type="button">
                    Apply Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-12 glass-effect p-8 rounded-2xl"
        >
          <p className="text-slate-600 mb-4">
            Don&apos;t see a position that fits? Send your resume — we&apos;ll reach out when a relevant role opens.
          </p>
          <button onClick={() => openApply('General Application')} className="btn-secondary" type="button">
            Send Us Your Resume
          </button>
        </motion.div>
      </section>

      {/* Life at iSparx */}
      <section className="section-container bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 text-slate-900">
            Life at <span className="gradient-text">{COMPANY}</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Flexible Work', desc: 'Work from anywhere with flexible hours that suit your lifestyle' },
            { title: 'Supportive Mentorship', desc: 'Guidance from seniors and regular feedback to help you grow' },
            { title: 'Collaborative Team', desc: 'Work closely with design, marketing, and engineering' },
            { title: 'Modern Tech', desc: 'Build with modern stacks and best practices' },
            { title: 'Team Activities', desc: 'Regular team meetups and celebrations' },
            { title: 'Real Impact', desc: 'Your work contributes directly to business outcomes' },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-effect p-6 rounded-2xl"
            >
              <h3 className="text-xl font-display font-bold mb-2 text-slate-900">{item.title}</h3>
              <p className="text-slate-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ Apply Modal */}
      <AnimatePresence>
        {isApplyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          >
            {/* overlay */}
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeApply} />

            {/* modal */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* header */}
              <div className="px-6 sm:px-8 py-6 bg-gradient-to-br from-slate-50 to-white border-b border-slate-200">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900">Apply for {selectedRole}</h3>
                    <p className="text-slate-600 mt-1">Submit your details and resume to {COMPANY}.</p>
                  </div>

                  {/* ✅ close (X) button */}
                  <button
                    type="button"
                    onClick={closeApply}
                    className="p-2 rounded-xl hover:bg-slate-900/5 transition"
                    aria-label="Close"
                  >
                    <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* body */}
              <form onSubmit={onSubmit} className="px-6 sm:px-8 py-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-slate-700">Full Name *</label>
                    <input
                      required
                      value={form.fullName}
                      onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Email *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Phone *</label>
                    <input
                      required
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Experience *</label>
                    <input
                      required
                      value={form.experience}
                      onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="e.g., 2 years"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Current Location *</label>
                    <input
                      required
                      value={form.location}
                      onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="City, State"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-slate-700">Portfolio / LinkedIn</label>
                    <input
                      value={form.portfolio}
                      onChange={(e) => setForm((p) => ({ ...p, portfolio: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                      placeholder="https://..."
                    />
                  </div>
                </div>

                {/* ✅ resume upload */}
                <div>
                  <label className="text-sm font-medium text-slate-700">Upload Resume (PDF/DOC) *</label>
                  <div className="mt-1 flex flex-col sm:flex-row gap-3 sm:items-center">
                    <input
                      ref={fileInputRef}
                      required
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                      className="block w-full text-sm text-slate-700 file:mr-4 file:rounded-full file:border-0 file:bg-slate-900/5 file:px-5 file:py-2 file:text-sm file:font-semibold file:text-slate-900 hover:file:bg-slate-900/10"
                    />
                  </div>
                  {resumeFile?.name ? (
                    <p className="text-xs text-slate-600 mt-2">
                      Selected: <span className="font-medium">{resumeFile.name}</span>
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500 mt-2">Choose a file to attach (PDF/DOC/DOCX).</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium text-slate-700">Message (Optional)</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    rows={4}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-primary-200"
                    placeholder="Tell us briefly why you’re a good fit..."
                  />
                </div>

                {/* ✅ footer buttons */}
                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                  <button
                    type="button"
                    onClick={closeApply}
                    className="px-6 py-3 rounded-full border border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400 transition-all"
                  >
                    Cancel
                  </button>

                  {/* ✅ submit button ALWAYS visible */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-8 py-3 rounded-full bg-slate-900 text-white font-semibold hover:opacity-95 transition disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>

              {status === 'error' && (
  <p className="text-sm text-red-600 mt-2">
    Submission failed. Please check all required fields + resume and try again.
  </p>
)}
{status === 'success' && (
  <p className="text-sm text-emerald-600 mt-2">
    Application submitted successfully! We’ll contact you soon.
  </p>
)}

              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

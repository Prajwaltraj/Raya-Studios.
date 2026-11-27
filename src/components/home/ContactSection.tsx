'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Check, AlertCircle, CheckCircle2, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/icons/SocialIcons'
import { TextAnimate } from '@/components/ui/TextAnimate'

interface ContactSectionProps {
  preselectedService?: string | null
}

const PROJECT_TYPES = ['Web app', 'UI/UX design', 'Full-stack', 'Automation Solutions', 'Other']
const BUDGET_OPTIONS = ['< ₹25k / $1k', '₹25k–₹1L / $1k–$5k', '₹1L–₹5L / $5k–$20k', '₹5L+ / $20k+', 'Not sure yet']

type FieldErrors = Partial<Record<'name' | 'email' | 'projectType' | 'message', string>>

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [projectType, setProjectType] = useState('')
  const [budget, setBudget] = useState('')
  const [message, setMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  // Pre-select service from services section
  useEffect(() => {
    if (preselectedService && !projectType) {
      const matched = PROJECT_TYPES.find(
        (t) => t.toLowerCase().includes(preselectedService.toLowerCase()) ||
               preselectedService.toLowerCase().includes(t.toLowerCase())
      )
      if (matched) setProjectType(matched)
      else setProjectType(preselectedService)
    }
  }, [preselectedService, projectType])

  const validate = (): boolean => {
    const e: FieldErrors = {}
    if (!name.trim() || name.trim().length < 2) e.name = 'Please enter your name (at least 2 characters).'
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email address.'
    if (!projectType) e.projectType = 'Please select a project type.'
    if (!message.trim() || message.trim().length < 10) e.message = 'Please write at least 10 characters.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setServerError(null)
    if (honeypot) { setSuccess(true); return }
    if (!validate()) return

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          services: [projectType],
          currency: 'INR',
          budgetRange: budget || 'Not specified',
          addOns: [],
          timeline: 'Flexible / Ongoing',
          brief: message.trim(),
          website_url: honeypot,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Submission failed.')
      setSuccess(true)
      setName(''); setEmail(''); setProjectType(''); setBudget(''); setMessage('')
    } catch (err: any) {
      setServerError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass = (field: keyof FieldErrors) =>
    `w-full px-4 py-3 rounded-xl border text-sm text-sage bg-ivory placeholder:text-sage-400 focus:outline-none transition-colors ${
      errors[field]
        ? 'border-vermilion focus:border-vermilion'
        : 'border-ivory-400 focus:border-sage'
    }`

  return (
    <section
      id="contact"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-36 text-sage overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 70% 45% at 25% 25%, rgba(242, 11, 11, 0.08) 0%, transparent 65%), radial-gradient(ellipse 75% 50% at 80% 55%, rgba(75, 90, 80, 0.18) 0%, transparent 68%), linear-gradient(to bottom, #E7E5D9 0%, #E2E2D6 72%, rgba(75, 90, 80, 0.55) 90%, #4B5A50 100%)',
      }}
    >
      {/* Continuous architectural blueprint grid fading into the sage footer */}
      <div
        aria-hidden="true"
        className="raya-studio-grid pointer-events-none absolute inset-0 opacity-80"
        style={{
          maskImage: 'linear-gradient(to bottom, black 0%, black 75%, transparent 96%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 75%, transparent 96%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            Get in touch
          </span>
          <TextAnimate
            as="h2"
            staggerDelay={0.08}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-sage"
          >
            Contact
          </TextAnimate>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form column */}
          <div className="lg:col-span-7">
            {success ? (
              <div className="p-10 rounded-2xl bg-ivory-100 border border-sage-300 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-sage-100 text-sage flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-sage">Message received!</h3>
                <p className="text-sm text-sage-700 max-w-sm mx-auto leading-relaxed">
                  Yashaswi and Prajwal will reply within 24 hours with a tailored proposal.
                </p>
                <button
                  onClick={() => setSuccess(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-sage text-ivory text-xs font-mono hover:bg-sage-700 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-8 sm:p-10 rounded-2xl bg-ivory-100 border border-ivory-400 shadow-sm space-y-6"
              >
                {/* Honeypot — hidden from real users */}
                <div style={{ display: 'none' }} aria-hidden>
                  <label htmlFor="hp_url">Do not fill this</label>
                  <input
                    id="hp_url"
                    type="text"
                    name="hp_url"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {serverError && (
                  <div className="p-3.5 rounded-lg bg-vermilion/10 border border-vermilion/30 text-vermilion text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="cf-name" className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                      Name <span className="text-vermilion">*</span>
                    </label>
                    <input
                      id="cf-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })) }}
                      placeholder="Your name or organisation"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="mt-1 text-xs text-vermilion">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="cf-email" className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                      Email <span className="text-vermilion">*</span>
                    </label>
                    <input
                      id="cf-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })) }}
                      placeholder="you@company.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="mt-1 text-xs text-vermilion">{errors.email}</p>}
                  </div>
                </div>

                {/* Project type */}
                <div>
                  <label htmlFor="cf-type" className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                    Project type <span className="text-vermilion">*</span>
                  </label>
                  <select
                    id="cf-type"
                    required
                    value={projectType}
                    onChange={(e) => { setProjectType(e.target.value); setErrors((p) => ({ ...p, projectType: undefined })) }}
                    className={`${inputClass('projectType')} appearance-none`}
                  >
                    <option value="" disabled>Select one…</option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.projectType && <p className="mt-1 text-xs text-vermilion">{errors.projectType}</p>}
                </div>

                {/* Budget (optional) */}
                <div>
                  <label htmlFor="cf-budget" className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                    Budget range <span className="text-sage-400 font-normal">(optional)</span>
                  </label>
                  <select
                    id="cf-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-ivory-400 focus:border-sage text-sm text-sage bg-ivory focus:outline-none appearance-none transition-colors"
                  >
                    <option value="">Not sure yet</option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="cf-message" className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                    Message <span className="text-vermilion">*</span>
                  </label>
                  <textarea
                    id="cf-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => { setMessage(e.target.value); setErrors((p) => ({ ...p, message: undefined })) }}
                    placeholder="Tell us what you're building, your timeline, and any key requirements…"
                    className={`${inputClass('message')} resize-none`}
                  />
                  <div className="flex justify-between mt-1 text-[11px] font-mono text-sage-500">
                    {errors.message
                      ? <span className="text-vermilion">{errors.message}</span>
                      : <span>Minimum 10 characters</span>}
                    <span>{message.length} / 3000</span>
                  </div>
                </div>

                {/* Submit */}
                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-vermilion text-ivory font-bold text-lg hover:bg-vermilion-hover disabled:opacity-50 transition-all transform hover:-translate-y-0.5 shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
                  >
                    {submitting ? 'Sending…' : (
                      <>
                        <span>Send message</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            {/* Email */}
            <div className="p-6 rounded-2xl bg-ivory-100 border border-ivory-400">
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-3">Email us</span>
              <a
                href="mailto:meet.raya26@gmail.com"
                className="inline-flex items-center gap-2 text-sm font-mono text-sage hover:text-vermilion transition-colors"
              >
                <Mail className="w-4 h-4 text-vermilion" />
                meet.raya26@gmail.com
              </a>
            </div>

            {/* GitHub links */}
            <div className="p-6 rounded-2xl bg-ivory-100 border border-ivory-400 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block">On GitHub</span>
              <a
                href="https://github.com/pmyashaswi-hub"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-sage hover:text-vermilion transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Yashaswi PM</span>
              </a>
              <a
                href="https://github.com/Prajwaltraj"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-sage hover:text-vermilion transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Prajwal T Raj</span>
              </a>
            </div>

            {/* LinkedIn */}
            <div className="p-6 rounded-2xl bg-ivory-100 border border-ivory-400 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block">LinkedIn</span>
              <a
                href="https://www.linkedin.com/in/yashaswi-pm"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-sage hover:text-vermilion transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>Yashaswi PM</span>
              </a>
              <a
                href="https://www.linkedin.com/in/prajwaltraj/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-sage hover:text-vermilion transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>Prajwal T Raj</span>
              </a>
            </div>

            {/* 24-Hour Review Guarantee + FAQ */}
            <div className="p-6 rounded-2xl bg-sage text-ivory space-y-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-ivory/60 block mb-1">
                  Turnaround Promise
                </span>
                <h3 className="text-lg font-bold text-ivory">
                  24-Hour Technical &amp; UX Review
                </h3>
                <p className="text-xs text-ivory/80 leading-relaxed mt-1">
                  Yashaswi reviews backend &amp; API architecture while Prajwal audits UI/UX scope. You receive clear milestones and a realistic timeline.
                </p>
              </div>
              <div className="pt-3 border-t border-ivory/15 space-y-2.5 text-xs">
                <div>
                  <p className="font-bold text-ivory">What do we receive at handoff?</p>
                  <p className="text-ivory/75">Full source code on GitHub, Figma files, deployment setup, and 30 days of support.</p>
                </div>
                <div>
                  <p className="font-bold text-ivory">Can we hire for design or dev only?</p>
                  <p className="text-ivory/75">Yes — choose UI/UX design or Full-stack in the form.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

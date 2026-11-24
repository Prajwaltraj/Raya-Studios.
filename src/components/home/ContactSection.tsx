'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Check, Copy, Sparkles, Mail, Phone, AlertCircle, CheckCircle2, DollarSign, IndianRupee } from 'lucide-react'
import { STUDIO_META, SCOPE_OPTIONS, TIMELINE_OPTIONS, BUDGET_OPTIONS, ADDON_OPTIONS } from '@/data/studio'
import { useClientUser } from '@/components/auth/ClerkAuthProvider'

interface ContactSectionProps {
  preselectedService?: string | null
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const auth = useClientUser()

  // Form State
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR')
  const [budgetRange, setBudgetRange] = useState<string>('')
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([])
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1])
  const [brief, setBrief] = useState('')
  const [honeypot, setHoneypot] = useState('')

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [copiedEmail, setCopiedEmail] = useState(false)

  // Pre-fill Clerk user details if signed in
  useEffect(() => {
    if (auth?.isSignedIn && auth?.user) {
      const u = auth.user as any
      const fullName = `${u.firstName || ''} ${u.lastName || ''}`.trim() || u.username || ''
      const primaryEmail = u.emailAddresses?.[0]?.emailAddress || ''
      if (fullName && !name) setName(fullName)
      if (primaryEmail && !email) setEmail(primaryEmail)
    }
  }, [auth?.isSignedIn, auth?.user, name, email])

  // Handle preselected service prop
  useEffect(() => {
    if (preselectedService && !selectedServices.includes(preselectedService)) {
      setSelectedServices((prev) => [...prev, preselectedService])
    }
  }, [preselectedService, selectedServices])

  // Reset budget if currency changes
  const handleCurrencyChange = (newCurrency: 'INR' | 'USD') => {
    setCurrency(newCurrency)
    setBudgetRange('')
  }

  const toggleService = (srv: string) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((s) => s !== srv) : [...prev, srv]
    )
  }

  const toggleAddOn = (addonId: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    )
  }

  const copyEmail = () => {
    navigator.clipboard.writeText(STUDIO_META.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMessage(null)

    // Honeypot check
    if (honeypot) {
      // Spam submission detected, silently fail
      setSubmitSuccess(true)
      return
    }

    if (!name.trim()) {
      setErrorMessage('Please provide your name or organization.')
      return
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please provide a valid email address.')
      return
    }
    if (selectedServices.length === 0) {
      setErrorMessage('Please select at least one project scope category.')
      return
    }
    if (!budgetRange) {
      setErrorMessage('Please choose an estimated budget tier.')
      return
    }
    if (!brief.trim() || brief.length < 10) {
      setErrorMessage('Please share a brief summary of your project goals (at least 10 characters).')
      return
    }

    setIsSubmitting(true)

    try {
      const clerkUserId = (auth?.user as any)?.id || null

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          services: selectedServices,
          currency,
          budgetRange,
          addOns: selectedAddOns,
          timeline,
          brief: brief.trim(),
          clerkUserId,
          website_url: honeypot,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.')
      }

      setSubmitSuccess(true)
      // Reset form
      setName('')
      setEmail('')
      setSelectedServices([])
      setBudgetRange('')
      setSelectedAddOns([])
      setBrief('')
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred. Please contact us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-28 bg-ivory text-sage-900 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-vermilion font-semibold block mb-2">
            05 • Start an Engagement
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-sage-900 mb-4">
            Request a Custom Quote
          </h2>
          <p className="text-base text-sage-700 font-normal leading-relaxed">
            Tell us about your project, timeline, and goals. We respond with a dedicated architecture breakdown and milestone proposal within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Form Column */}
          <div className="lg:col-span-8">
            {submitSuccess ? (
              <div className="p-8 sm:p-12 rounded-2xl bg-ivory-100 border border-sage-300 text-center space-y-4 animate-in fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-sage-900">
                  Inquiry Received & Logged
                </h3>
                <p className="text-sm text-sage-700 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. Yashaswi and Prajwal have received your brief in the studio queue and will reply to your email with a technical specification within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-2.5 rounded-full bg-sage-800 text-ivory text-xs font-mono hover:bg-sage-900 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-2xl bg-ivory-100 border border-ivory-400 shadow-sm space-y-8">
                {/* Honeypot field (hidden from real users) */}
                <div style={{ display: 'none' }}>
                  <label htmlFor="website_url">Do not fill this</label>
                  <input
                    type="text"
                    id="website_url"
                    name="website_url"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Clerk Pre-fill Notification if Signed In */}
                {auth?.isSignedIn && (
                  <div className="p-3 rounded-lg bg-sage-200/80 text-sage-800 text-xs font-mono flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-vermilion" />
                    <span>Signed in as Noticed Member. Name & email are auto-filled and verified.</span>
                  </div>
                )}

                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-3.5 rounded-lg bg-vermilion/10 border border-vermilion/30 text-vermilion text-xs font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* 1. Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                      Your Name / Org <span className="text-vermilion">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Rivera or Acme Labs"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ivory-400 focus:border-sage-700 focus:outline-none text-sm text-sage-900 placeholder:text-sage-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                      Work Email <span className="text-vermilion">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-ivory-400 focus:border-sage-700 focus:outline-none text-sm text-sage-900 placeholder:text-sage-400 transition-colors"
                    />
                  </div>
                </div>

                {/* 2. Scope Multi-Select */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2.5">
                    Project Scope (Select all that apply) <span className="text-vermilion">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((scope) => {
                      const isSelected = selectedServices.includes(scope)
                      return (
                        <button
                          type="button"
                          key={scope}
                          onClick={() => toggleService(scope)}
                          className={`px-4 py-2 rounded-full text-xs font-mono transition-all ${
                            isSelected
                              ? 'bg-sage-800 text-ivory font-bold shadow-sm ring-2 ring-vermilion'
                              : 'bg-ivory border border-ivory-400 text-sage-700 hover:border-sage-400'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}
                          {scope}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 3. Dual-Currency Toggle & Budget Selector */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-sage-600">
                      Estimated Budget Range <span className="text-vermilion">*</span>
                    </label>

                    {/* Dual-Currency Toggle */}
                    <div className="flex items-center gap-1 p-0.5 rounded-full bg-ivory border border-ivory-400 text-xs font-mono">
                      <button
                        type="button"
                        onClick={() => handleCurrencyChange('INR')}
                        className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${
                          currency === 'INR'
                            ? 'bg-sage-800 text-ivory font-bold shadow-xs'
                            : 'text-sage-600 hover:text-sage-900'
                        }`}
                      >
                        <IndianRupee className="w-3 h-3" />
                        <span>INR (₹)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCurrencyChange('USD')}
                        className={`px-3 py-1 rounded-full transition-all flex items-center gap-1 ${
                          currency === 'USD'
                            ? 'bg-sage-800 text-ivory font-bold shadow-xs'
                            : 'text-sage-600 hover:text-sage-900'
                        }`}
                      >
                        <DollarSign className="w-3 h-3" />
                        <span>USD ($)</span>
                      </button>
                    </div>
                  </div>

                  {/* Budget Pills */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {BUDGET_OPTIONS[currency].map((range) => {
                      const isSelected = budgetRange === range
                      return (
                        <button
                          type="button"
                          key={range}
                          onClick={() => setBudgetRange(range)}
                          className={`p-3 text-left rounded-xl text-xs font-mono transition-all border ${
                            isSelected
                              ? 'bg-sage-800 text-ivory font-bold border-vermilion shadow-sm'
                              : 'bg-ivory border-ivory-400 text-sage-800 hover:border-sage-400'
                          }`}
                        >
                          <span className="block text-sm font-semibold">{range.split(' ')[0]}</span>
                          <span className="text-[11px] opacity-80">{range.substring(range.indexOf(' ') + 1)}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* 4. Optional Add-On Scope Checkboxes */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2.5">
                    Optional Add-Ons (Quoted Separately)
                  </label>
                  <div className="space-y-2">
                    {ADDON_OPTIONS.map((addon) => {
                      const isChecked = selectedAddOns.includes(addon.id)
                      return (
                        <label
                          key={addon.id}
                          className={`flex items-start gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                            isChecked
                              ? 'bg-sage-200/50 border-sage-500'
                              : 'bg-ivory border-ivory-400 hover:border-sage-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleAddOn(addon.id)}
                            className="mt-0.5 rounded border-sage-400 text-vermilion focus:ring-vermilion"
                          />
                          <div>
                            <span className="font-bold text-sage-900 block">{addon.label}</span>
                            <span className="text-sage-600 text-[11px] font-mono">{addon.description}</span>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>

                {/* 5. Timeline Preference */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2.5">
                    Target Timeline
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {TIMELINE_OPTIONS.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTimeline(t)}
                        className={`p-2.5 rounded-lg text-xs font-mono text-center transition-all border ${
                          timeline === t
                            ? 'bg-sage-800 text-ivory font-bold border-sage-800 shadow-sm'
                            : 'bg-ivory border-ivory-400 text-sage-700 hover:border-sage-400'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 6. Project Brief */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-sage-600 mb-2">
                    Project Brief & Key Goals <span className="text-vermilion">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Tell us what you are building, target users, key integrations (e.g. AI models, Stripe, databases), or current pain points..."
                    className="w-full px-4 py-3 rounded-xl bg-ivory border border-ivory-400 focus:border-sage-700 focus:outline-none text-sm text-sage-900 placeholder:text-sage-400 transition-colors"
                  />
                  <div className="flex items-center justify-between mt-1 text-[11px] font-mono text-sage-500">
                    <span>Minimum 10 characters</span>
                    <span>{brief.length} / 3000</span>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-sage-600 font-mono">
                    Direct founder review • No spam guaranteed
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-vermilion text-ivory font-medium text-xs tracking-wide hover:bg-vermilion-hover disabled:opacity-50 transition-all shadow-md transform hover:-translate-y-0.5"
                  >
                    {isSubmitting ? (
                      <span>Sending Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Direct Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Direct Founder Email */}
            <div className="p-6 rounded-2xl bg-ivory-100 border border-ivory-400">
              <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-2">
                Direct Founders Inbox
              </span>
              <p className="text-xs text-sage-700 leading-relaxed mb-4">
                Prefer email over forms? You can write directly to our joint founder inbox for RFPs and technical discussions.
              </p>

              <button
                onClick={copyEmail}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-ivory border border-ivory-400 hover:border-vermilion text-xs font-mono text-sage-900 transition-colors"
              >
                <div className="flex items-center gap-2 truncate">
                  <Mail className="w-3.5 h-3.5 text-vermilion shrink-0" />
                  <span className="truncate">{STUDIO_META.email}</span>
                </div>
                {copiedEmail ? (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-sage-400 shrink-0" />
                )}
              </button>
            </div>

            {/* Turnaround Commitment */}
            <div className="p-6 rounded-2xl bg-sage-900 text-ivory border border-sage-800 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-vermilion font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-vermilion" />
                <span>Our Turnaround Promise</span>
              </div>
              <h4 className="font-serif text-lg font-bold text-ivory">
                24-Hour Technical Review
              </h4>
              <p className="text-xs text-ivory-300 leading-relaxed">
                Yashaswi reviews architecture & backend viability while Prajwal audits UI/UX scope. You will receive concrete scope milestones and an estimated delivery roadmap.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

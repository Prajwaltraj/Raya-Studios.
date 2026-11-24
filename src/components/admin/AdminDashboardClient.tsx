'use client'

import React, { useState } from 'react'
import {
  Users,
  Eye,
  Mail,
  TrendingUp,
  Download,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Sparkles,
  ShieldAlert,
  Smartphone,
  Monitor,
  IndianRupee,
  DollarSign,
  ExternalLink,
  ChevronRight,
  X,
  FileSpreadsheet,
} from 'lucide-react'

export interface SerializedLead {
  id: string
  name: string
  email: string
  services: string[]
  currency: string
  budgetRange: string
  addOns: string[]
  timeline: string
  brief: string
  clerkUserId: string | null
  isClerkVerified: boolean
  status: string
  createdAt: string
}

export interface SerializedVisitor {
  id: string
  clerkUserId: string
  email: string
  name: string | null
  visitCount: number
  firstSeenAt: string
  lastSeenAt: string
}

export interface AnalyticsSummary {
  totalViews7d: number
  totalViews30d: number
  uniqueVisitors: number
  totalInquiries: number
  conversionRate: string
  noticedUsersCount: number
  pipelineINR: string
  pipelineUSD: string
  deviceSplit: {
    desktop: number
    mobile: number
  }
  topReferrers: { referrer: string; count: number }[]
  dailyTrends: { date: string; views: number; inquiries: number }[]
}

interface AdminDashboardClientProps {
  initialLeads: SerializedLead[]
  initialVisitors: SerializedVisitor[]
  summary: AnalyticsSummary
  adminUser: {
    email?: string
    name?: string
  }
}

export function AdminDashboardClient({
  initialLeads,
  initialVisitors,
  summary,
  adminUser,
}: AdminDashboardClientProps) {
  const [leads, setLeads] = useState<SerializedLead[]>(initialLeads)
  const [activeTab, setActiveTab] = useState<'leads' | 'visitors'>('leads')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [currencyFilter, setCurrencyFilter] = useState('All')
  const [selectedLead, setSelectedLead] = useState<SerializedLead | null>(null)
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<string | null>(null)

  // Status options
  const statusOptions = ['New', 'Contacted', 'In Discovery', 'Closed']

  // Handle instant status change
  const handleStatusChange = async (leadId: string, newStatus: string) => {
    setIsUpdatingStatus(leadId)
    try {
      const res = await fetch(`/api/admin/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
        )
        if (selectedLead?.id === leadId) {
          setSelectedLead((prev) => (prev ? { ...prev, status: newStatus } : null))
        }
      }
    } catch (err) {
      console.error('Failed to update lead status:', err)
    } finally {
      setIsUpdatingStatus(null)
    }
  }

  // Filter leads
  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.brief.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.services.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesStatus = statusFilter === 'All' || l.status === statusFilter
    const matchesCurrency = currencyFilter === 'All' || l.currency === currencyFilter

    return matchesSearch && matchesStatus && matchesCurrency
  })

  // Filter visitors
  const filteredVisitors = initialVisitors.filter((v) =>
    v.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (v.name && v.name.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const handleExportCsv = () => {
    window.location.href = '/api/admin/export'
  }

  return (
    <div className="space-y-10">
      {/* Founder Welcome Bar */}
      <div className="p-6 rounded-2xl bg-sage-900 border border-sage-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-sage-400">Founder Operations Terminal</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
            Welcome back, {adminUser.name || 'Founder'}
          </h1>
          <p className="text-xs font-mono text-sage-400 mt-1">
            Authenticated via {adminUser.email}
          </p>
        </div>

        <button
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-vermilion text-ivory text-xs font-mono font-medium hover:bg-vermilion-hover transition-colors shadow-sm"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export All Leads (CSV)</span>
        </button>
      </div>

      {/* KPI Metric Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Total Views 7d */}
        <div className="p-5 rounded-xl bg-sage-900 border border-sage-800">
          <div className="flex items-center justify-between text-sage-400 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Views (7d / 30d)</span>
            <Eye className="w-4 h-4 text-sage-400" />
          </div>
          <div className="font-mono text-2xl font-bold text-ivory">
            {summary.totalViews7d}
            <span className="text-xs text-sage-500 font-normal ml-1">/ {summary.totalViews30d}</span>
          </div>
          <span className="text-[10px] font-mono text-sage-400 mt-1 block">Live Traffic Logs</span>
        </div>

        {/* Unique Visitors */}
        <div className="p-5 rounded-xl bg-sage-900 border border-sage-800">
          <div className="flex items-center justify-between text-sage-400 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Unique Visitors</span>
            <Users className="w-4 h-4 text-sage-400" />
          </div>
          <div className="font-mono text-2xl font-bold text-ivory">
            {summary.uniqueVisitors}
          </div>
          <span className="text-[10px] font-mono text-sage-400 mt-1 block">Distinct Devices</span>
        </div>

        {/* Total Inquiries */}
        <div className="p-5 rounded-xl bg-sage-900 border border-sage-800">
          <div className="flex items-center justify-between text-sage-400 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Total Leads</span>
            <Mail className="w-4 h-4 text-sage-400" />
          </div>
          <div className="font-mono text-2xl font-bold text-ivory">
            {summary.totalInquiries}
          </div>
          <span className="text-[10px] font-mono text-sage-400 mt-1 block">Active Inquiries</span>
        </div>

        {/* Conversion Rate */}
        <div className="p-5 rounded-xl bg-sage-900 border border-sage-800">
          <div className="flex items-center justify-between text-sage-400 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Lead Conv. Rate</span>
            <TrendingUp className="w-4 h-4 text-sage-400" />
          </div>
          <div className="font-mono text-2xl font-bold text-emerald-400">
            {summary.conversionRate}
          </div>
          <span className="text-[10px] font-mono text-sage-400 mt-1 block">Views to Inquiries</span>
        </div>

        {/* Noticed Clerk Users */}
        <div className="p-5 rounded-xl bg-sage-900 border border-sage-800">
          <div className="flex items-center justify-between text-sage-400 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Noticed Users</span>
            <Sparkles className="w-4 h-4 text-vermilion" />
          </div>
          <div className="font-mono text-2xl font-bold text-ivory">
            {summary.noticedUsersCount}
          </div>
          <span className="text-[10px] font-mono text-sage-400 mt-1 block">Clerk Sign-ins</span>
        </div>

        {/* Estimated Pipeline Value */}
        <div className="p-5 rounded-xl bg-sage-900 border border-sage-800">
          <div className="flex items-center justify-between text-sage-400 mb-2">
            <span className="text-[11px] font-mono uppercase tracking-wider">Est. Pipeline</span>
            <IndianRupee className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-mono text-base font-bold text-ivory truncate">
            {summary.pipelineINR}
          </div>
          <span className="text-[11px] font-mono text-sage-300 block truncate">
            {summary.pipelineUSD}
          </span>
        </div>
      </div>

      {/* 14-Day Traffic & Inquiry Trend + Breakdown Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Trend Chart */}
        <div className="lg:col-span-8 p-6 rounded-2xl bg-sage-900 border border-sage-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-400">
                Studio Telemetry
              </span>
              <h3 className="font-serif text-lg font-bold text-ivory">
                14-Day Traffic & Inquiries Velocity
              </h3>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-sage-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-sage-500" />
                <span>Page Views</span>
              </span>
              <span className="flex items-center gap-1.5 text-sage-300">
                <span className="w-2.5 h-2.5 rounded-sm bg-vermilion" />
                <span>Inquiries</span>
              </span>
            </div>
          </div>

          {/* SVG Visual Bars */}
          <div className="pt-4 h-48 flex items-end gap-2 border-b border-sage-800">
            {summary.dailyTrends.map((d, idx) => {
              const maxViews = Math.max(...summary.dailyTrends.map((t) => t.views), 10)
              const heightPct = Math.max(8, Math.round((d.views / maxViews) * 100))
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                  <div className="relative w-full flex items-end justify-center h-full">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full max-w-[28px] rounded-t bg-sage-600 group-hover:bg-sage-400 transition-all relative"
                    >
                      {d.inquiries > 0 && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-vermilion ring-2 ring-sage-900" />
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-sage-500 group-hover:text-ivory transition-colors">
                    {d.date.slice(5)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Device & Referrer Split */}
        <div className="lg:col-span-4 space-y-6">
          {/* Device Split */}
          <div className="p-6 rounded-2xl bg-sage-900 border border-sage-800">
            <span className="text-xs font-mono uppercase tracking-wider text-sage-400 block mb-3">
              Device Breakdown
            </span>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-ivory">
                  <Monitor className="w-4 h-4 text-sage-400" />
                  <span>Desktop</span>
                </span>
                <span className="font-bold text-ivory">{summary.deviceSplit.desktop}%</span>
              </div>
              <div className="w-full bg-sage-800 h-2 rounded-full overflow-hidden">
                <div
                  style={{ width: `${summary.deviceSplit.desktop}%` }}
                  className="bg-sage-400 h-full rounded-full"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="flex items-center gap-2 text-ivory">
                  <Smartphone className="w-4 h-4 text-sage-400" />
                  <span>Mobile</span>
                </span>
                <span className="font-bold text-ivory">{summary.deviceSplit.mobile}%</span>
              </div>
              <div className="w-full bg-sage-800 h-2 rounded-full overflow-hidden">
                <div
                  style={{ width: `${summary.deviceSplit.mobile}%` }}
                  className="bg-vermilion h-full rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Top Referrers */}
          <div className="p-6 rounded-2xl bg-sage-900 border border-sage-800">
            <span className="text-xs font-mono uppercase tracking-wider text-sage-400 block mb-3">
              Top Traffic Sources
            </span>
            <div className="space-y-2 text-xs font-mono">
              {summary.topReferrers.length === 0 ? (
                <span className="text-sage-500">Direct Navigation / Organic</span>
              ) : (
                summary.topReferrers.map((r, i) => (
                  <div key={i} className="flex items-center justify-between text-sage-300">
                    <span className="truncate max-w-[180px]">{r.referrer}</span>
                    <span className="text-ivory font-bold">{r.count}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Leads & Noticed Visitors Management Section */}
      <div className="p-6 sm:p-8 rounded-2xl bg-sage-900 border border-sage-800 space-y-6">
        {/* Table Header & Controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-sage-800">
          {/* Tabs */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-sage-950 border border-sage-800">
            <button
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 ${
                activeTab === 'leads'
                  ? 'bg-ivory text-sage-950 font-bold shadow-sm'
                  : 'text-sage-400 hover:text-ivory'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Inquiries ({leads.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('visitors')}
              className={`px-4 py-2 rounded-lg text-xs font-mono transition-all flex items-center gap-2 ${
                activeTab === 'visitors'
                  ? 'bg-ivory text-sage-950 font-bold shadow-sm'
                  : 'text-sage-400 hover:text-ivory'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>&ldquo;Get Noticed&rdquo; Visitors ({initialVisitors.length})</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-sage-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search leads, email, brief..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-sage-950 border border-sage-800 text-xs text-ivory placeholder:text-sage-500 focus:outline-none focus:border-sage-600 font-mono"
              />
            </div>

            {activeTab === 'leads' && (
              <>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-sage-950 border border-sage-800 text-xs font-mono text-ivory focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Discovery">In Discovery</option>
                  <option value="Closed">Closed</option>
                </select>

                <select
                  value={currencyFilter}
                  onChange={(e) => setCurrencyFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-sage-950 border border-sage-800 text-xs font-mono text-ivory focus:outline-none"
                >
                  <option value="All">All Currencies</option>
                  <option value="INR">INR (₹)</option>
                  <option value="USD">USD ($)</option>
                </select>
              </>
            )}
          </div>
        </div>

        {/* Tab 1: Contact Leads Table */}
        {activeTab === 'leads' && (
          <div className="overflow-x-auto">
            {filteredLeads.length === 0 ? (
              <div className="text-center py-16 text-sage-500 text-xs font-mono">
                No inquiries match your filter criteria.
              </div>
            ) : (
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-sage-800 text-sage-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3">Lead / Organization</th>
                    <th className="py-3 px-3">Services</th>
                    <th className="py-3 px-3">Budget & Currency</th>
                    <th className="py-3 px-3">Timeline</th>
                    <th className="py-3 px-3">Verified</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-850">
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="hover:bg-sage-850/50 transition-colors group"
                    >
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-ivory block text-sm">
                          {lead.name}
                        </span>
                        <span className="text-sage-400 text-xs block">
                          {lead.email}
                        </span>
                        <span className="text-[10px] text-sage-500 block">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </span>
                      </td>

                      <td className="py-3.5 px-3 max-w-[200px]">
                        <div className="flex flex-wrap gap-1">
                          {lead.services.map((s, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-sage-800 text-sage-300 text-[10px]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-3.5 px-3">
                        <span className="font-bold text-ivory block">
                          {lead.budgetRange}
                        </span>
                        <span className="text-[10px] text-sage-400">
                          {lead.currency}
                          {lead.addOns.length > 0 && ` • +${lead.addOns.length} add-ons`}
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-sage-300">
                        {lead.timeline}
                      </td>

                      <td className="py-3.5 px-3">
                        {lead.isClerkVerified ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px]">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Clerk ID</span>
                          </span>
                        ) : (
                          <span className="text-sage-500 text-[10px]">Guest</span>
                        )}
                      </td>

                      <td className="py-3.5 px-3">
                        <select
                          value={lead.status}
                          disabled={isUpdatingStatus === lead.id}
                          onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono border focus:outline-none ${
                            lead.status === 'New'
                              ? 'bg-vermilion/20 text-vermilion border-vermilion/40'
                              : lead.status === 'Contacted'
                              ? 'bg-amber-950 text-amber-300 border-amber-800'
                              : lead.status === 'In Discovery'
                              ? 'bg-blue-950 text-blue-300 border-blue-800'
                              : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                          }`}
                        >
                          {statusOptions.map((opt) => (
                            <option key={opt} value={opt} className="bg-sage-950 text-ivory">
                              {opt}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="py-3.5 px-3 text-right">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="px-3 py-1.5 rounded-lg bg-sage-800 hover:bg-sage-750 text-ivory text-xs transition-colors"
                        >
                          View Brief
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* Tab 2: Noticed Visitors ("Get Noticed") */}
        {activeTab === 'visitors' && (
          <div className="overflow-x-auto">
            {filteredVisitors.length === 0 ? (
              <div className="text-center py-16 text-sage-500 text-xs font-mono">
                No signed-in visitors registered yet. Visitors who sign in via Clerk &ldquo;Get Noticed&rdquo; will appear here.
              </div>
            ) : (
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-sage-800 text-sage-400 uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3">Visitor Name / Email</th>
                    <th className="py-3 px-3">Clerk User Identifier</th>
                    <th className="py-3 px-3">Visits Count</th>
                    <th className="py-3 px-3">First Seen</th>
                    <th className="py-3 px-3">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sage-850">
                  {filteredVisitors.map((v) => (
                    <tr key={v.id} className="hover:bg-sage-850/50 transition-colors">
                      <td className="py-3.5 px-3">
                        <span className="font-bold text-ivory block text-sm">
                          {v.name || 'Anonymous Noticed Visitor'}
                        </span>
                        <span className="text-sage-400 text-xs">{v.email}</span>
                      </td>

                      <td className="py-3.5 px-3 text-sage-400 text-[11px]">
                        {v.clerkUserId}
                      </td>

                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-sage-800 text-ivory font-bold">
                          {v.visitCount}
                        </span>
                      </td>

                      <td className="py-3.5 px-3 text-sage-400">
                        {new Date(v.firstSeenAt).toLocaleString()}
                      </td>

                      <td className="py-3.5 px-3 text-sage-300">
                        {new Date(v.lastSeenAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>

      {/* Slide-over Brief Viewer Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sage-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-sage-900 border border-sage-700 rounded-2xl p-6 sm:p-8 shadow-2xl text-ivory max-h-[90vh] overflow-y-auto space-y-6">
            <button
              onClick={() => setSelectedLead(null)}
              className="absolute top-5 right-5 p-1.5 rounded-lg text-sage-400 hover:text-ivory hover:bg-sage-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-sage-800 text-vermilion">
                  Lead Details
                </span>
                <span className="text-xs font-mono text-sage-400">
                  ID: {selectedLead.id}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-ivory">
                {selectedLead.name}
              </h3>
              <a
                href={`mailto:${selectedLead.email}`}
                className="text-xs font-mono text-sage-400 hover:text-vermilion flex items-center gap-1 mt-0.5"
              >
                <span>{selectedLead.email}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Metadata Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-sage-950 border border-sage-800 text-xs font-mono">
              <div>
                <span className="text-sage-500 block text-[10px] uppercase">Budget Tier</span>
                <span className="font-bold text-ivory">{selectedLead.budgetRange}</span>
              </div>
              <div>
                <span className="text-sage-500 block text-[10px] uppercase">Currency</span>
                <span className="font-bold text-ivory">{selectedLead.currency}</span>
              </div>
              <div>
                <span className="text-sage-500 block text-[10px] uppercase">Timeline</span>
                <span className="font-bold text-ivory">{selectedLead.timeline}</span>
              </div>
              <div>
                <span className="text-sage-500 block text-[10px] uppercase">Status</span>
                <span className="font-bold text-vermilion">{selectedLead.status}</span>
              </div>
            </div>

            {/* Scope Deliverables */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-400 block mb-2">
                Requested Services:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedLead.services.map((s, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-sage-800 text-sage-200 text-xs font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Add-Ons */}
            {selectedLead.addOns.length > 0 && (
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-sage-400 block mb-2">
                  Optional Add-Ons:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLead.addOns.map((a, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-sage-800 text-sage-300 text-xs font-mono"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Project Brief */}
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-sage-400 block mb-2">
                Project Goals & Message:
              </span>
              <div className="p-4 rounded-xl bg-sage-950 border border-sage-800 text-sm text-ivory-100 whitespace-pre-wrap font-sans leading-relaxed">
                {selectedLead.brief}
              </div>
            </div>

            {/* Status Update Quick Bar */}
            <div className="pt-4 border-t border-sage-800 flex items-center justify-between">
              <span className="text-xs font-mono text-sage-400">
                Update Status:
              </span>
              <div className="flex items-center gap-2">
                {statusOptions.map((st) => (
                  <button
                    key={st}
                    onClick={() => handleStatusChange(selectedLead.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                      selectedLead.status === st
                        ? 'bg-vermilion text-ivory font-bold'
                        : 'bg-sage-800 text-sage-300 hover:text-ivory'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

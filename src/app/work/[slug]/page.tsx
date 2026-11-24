import React from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowUpRight, ExternalLink, Sparkles, Cpu, Layers, Layout, CheckCircle2 } from 'lucide-react'
import { GithubIcon } from '@/components/icons/SocialIcons'
import { PROJECTS } from '@/data/studio'

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    return {
      title: 'Project Not Found | Yashaswi & Prajwal Studio',
    }
  }

  return {
    title: `${project.title} — Case Study | Yashaswi PM × Prajwal T Raj`,
    description: project.subtitle,
  }
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    notFound()
  }

  return (
    <article className="pt-32 pb-24 bg-ivory text-sage-900 min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/#reel"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-sage-600 hover:text-vermilion transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Film-Strip Reel</span>
          </Link>
        </div>

        {/* Hero Case Study Header */}
        <div className="pb-12 border-b border-ivory-500/60 mb-12">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono px-3 py-1 rounded bg-sage-200 text-sage-800 uppercase tracking-wider font-semibold">
              Case Study
            </span>
            <span className="text-xs font-mono text-sage-600">
              {project.category.join(' • ')}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-sage-900 mb-6">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-sage-700 font-light leading-relaxed max-w-3xl mb-8">
            {project.subtitle}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vermilion text-ivory text-xs font-medium hover:bg-vermilion-hover shadow-sm transition-all"
              >
                <span>Launch Production Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sage-800 text-ivory text-xs font-medium hover:bg-sage-900 transition-all"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>View Source Code</span>
              </a>
            )}
            <a
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-sage-500 text-sage-900 hover:border-vermilion hover:text-vermilion text-xs font-mono font-medium transition-colors ml-auto"
            >
              <span>Build Something Similar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Verified Outcome Metric Card */}
        <div className="mb-16 p-8 rounded-2xl bg-sage-900 text-ivory border border-sage-800 shadow-film">
          <div className="flex items-center gap-2 text-xs font-mono text-vermilion mb-2 font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-vermilion" />
            <span>The Verified Impact</span>
          </div>
          <p className="font-serif text-xl sm:text-2xl italic text-ivory-100 leading-snug mb-8">
            &ldquo;{project.outcome}&rdquo;
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-sage-800">
            {project.metrics.map((m) => (
              <div key={m.label} className="p-4 rounded-xl bg-sage-850/60 border border-sage-800">
                <span className="block font-mono text-3xl font-bold text-ivory mb-1">
                  {m.value}
                </span>
                <span className="text-xs font-mono text-sage-400">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Co-Founders Role Allocation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 rounded-2xl bg-ivory-100 border border-ivory-400 mb-16">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-sage-500 block">
              Engineering Architecture
            </span>
            <h4 className="font-serif text-lg font-bold text-sage-900 mt-1">Yashaswi PM</h4>
            <p className="text-xs text-sage-700 mt-1">{project.roles.yashaswi}</p>
          </div>
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-sage-500 block">
              UI/UX & Product Design
            </span>
            <h4 className="font-serif text-lg font-bold text-sage-900 mt-1">Prajwal T Raj</h4>
            <p className="text-xs text-sage-700 mt-1">{project.roles.prajwal}</p>
          </div>
        </div>

        {/* Detailed Case Sections */}
        <div className="space-y-16">
          {/* 1. Problem */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-ivory-400">
              <span className="w-2 h-5 bg-vermilion rounded-full" />
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-sage-900">
                01 • The Problem & System Context
              </h2>
            </div>
            <p className="text-base text-sage-800 leading-relaxed font-normal">
              {project.problem}
            </p>
          </section>

          {/* 2. Approach & Architecture */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-ivory-400">
              <span className="w-2 h-5 bg-vermilion rounded-full" />
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-sage-900">
                02 • The Approach & Technical Architecture
              </h2>
            </div>
            <p className="text-base text-sage-800 leading-relaxed font-normal">
              {project.approach.summary}
            </p>

            <div className="p-6 rounded-xl bg-ivory-100 border border-ivory-400 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-sage-700 font-bold">
                Key Architectural Decisions:
              </h3>
              <ul className="space-y-2.5">
                {project.approach.architectureNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-sage-800">
                    <Cpu className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Design Tokens Matrix */}
            <div className="p-5 rounded-xl bg-sage-900 text-ivory border border-sage-800">
              <span className="text-xs font-mono uppercase tracking-wider text-sage-400 block mb-3 font-semibold">
                Design System & Visual Tokens:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-ivory-200">
                {project.approach.designTokens.map((t, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-vermilion" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. The Craft */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 pb-2 border-b border-ivory-400">
              <span className="w-2 h-5 bg-vermilion rounded-full" />
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-sage-900">
                03 • The Craft & Interface Experience
              </h2>
            </div>
            <p className="text-base text-sage-800 leading-relaxed font-normal">
              {project.craft.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-ivory-100 border border-ivory-400">
                <div className="flex items-center gap-2 text-sm font-bold text-sage-900 mb-3">
                  <Layout className="w-4 h-4 text-vermilion" />
                  <span>Desktop Experience</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-sage-700 list-disc list-inside">
                  {project.craft.desktopFeatures.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-ivory-100 border border-ivory-400">
                <div className="flex items-center gap-2 text-sm font-bold text-sage-900 mb-3">
                  <Layers className="w-4 h-4 text-vermilion" />
                  <span>Mobile & Responsive Craft</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-sage-700 list-disc list-inside">
                  {project.craft.mobileFeatures.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Stack Pills */}
          <section className="pt-8 border-t border-ivory-400">
            <span className="text-xs font-mono uppercase tracking-wider text-sage-500 block mb-3 font-semibold">
              Complete Technologies & Libraries
            </span>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 text-xs font-mono rounded-lg bg-sage-200 text-sage-800 font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Footer Next Case Study Links */}
        <div className="mt-20 pt-12 border-t border-ivory-400/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link
            href="/#reel"
            className="inline-flex items-center gap-2 text-xs font-mono text-sage-700 hover:text-vermilion transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to All Studio Reel Works</span>
          </Link>

          <a
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-vermilion text-ivory text-xs font-medium hover:bg-vermilion-hover shadow-sm transition-all"
          >
            <span>Discuss This Project With The Founders</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  )
}

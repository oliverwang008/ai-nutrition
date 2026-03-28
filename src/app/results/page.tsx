'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface MacroDetail {
  grams: number
  percentage: number
  calories: number
}

interface FoodCategory {
  category: string
  examples: string[]
  reason: string
}

interface Supplement {
  supplement: string
  reason: string
  priority: 'essential' | 'beneficial' | 'optional'
}

interface Citation {
  title: string
  authors: string
  journal: string
  year: number
  url: string
  relevance: string
}

interface NutritionPlan {
  recommendedDiet: string
  dietDescription: string
  dailyCalories: number
  caloricGoalRationale: string
  macros: {
    protein: MacroDetail
    fat: MacroDetail
    carbohydrates: MacroDetail
  }
  keyPrinciples: string[]
  recommendedFoods: FoodCategory[]
  foodsToLimit: string[]
  mealTiming: string
  supplementConsiderations: Supplement[]
  personalizedInsights: string
  citations: Citation[]
}

const NUTRITION_API_URL =
  process.env.NEXT_PUBLIC_NUTRITION_API_URL ||
  'https://nutritionplan-u2simderaq-uc.a.run.app'

// ─────────────────────────────────────────────────────────────────────────────
// LOGO
// ─────────────────────────────────────────────────────────────────────────────

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#5DB82A]" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
        <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="#5DB82A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight text-[#ede5d3]">BiteWise</span>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// LOADING
// ─────────────────────────────────────────────────────────────────────────────

function LoadingState() {
  const messages = [
    'Calculating your metabolic baseline…',
    'Analysing your health profile…',
    'Calibrating macronutrient targets…',
    'Sourcing evidence-based recommendations…',
    'Compiling your personalised plan…',
  ]
  const [msgIdx, setMsgIdx] = useState(0)
  const [msgVisible, setMsgVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgVisible(false)
      setTimeout(() => {
        setMsgIdx(prev => (prev + 1) % messages.length)
        setMsgVisible(true)
      }, 300)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#080a06] flex flex-col items-center justify-center px-6">
      <div className="relative mb-12">
        <svg viewBox="0 0 24 24" className="w-14 h-14 fill-[#5DB82A] animate-float" xmlns="http://www.w3.org/2000/svg">
          <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
        </svg>
        <div
          className="absolute inset-0 -m-5 rounded-full border border-[#4d7a2a]/18"
          style={{ animation: 'pulse-ring 2.2s ease-out infinite' }}
        />
        <div
          className="absolute inset-0 -m-9 rounded-full border border-[#4d7a2a]/08"
          style={{ animation: 'pulse-ring 2.2s ease-out infinite 0.6s' }}
        />
      </div>

      <h2 className="font-display text-[2rem] font-light text-[#ede5d3] mb-4 text-center">
        Building Your Plan
      </h2>

      <p
        className="font-body text-sm text-center transition-opacity duration-300"
        style={{
          color: 'rgba(237,229,211,0.42)',
          opacity: msgVisible ? 1 : 0,
          minHeight: 24,
        }}
      >
        {messages[msgIdx]}
      </p>

      <div className="mt-10 w-44 h-px bg-[#4d7a2a]/15 rounded overflow-hidden">
        <div
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#6fa33d]/50 to-transparent rounded"
          style={{ animation: 'shimmer 1.8s ease-in-out infinite' }}
        />
      </div>

      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1);   opacity: 1; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes shimmer {
          0%   { transform: translateX(-300%); }
          100% { transform: translateX(500%); }
        }
      `}</style>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MACRO BAR
// ─────────────────────────────────────────────────────────────────────────────

function MacroBar({
  label,
  grams,
  percentage,
  calories,
  color,
  delay = 0,
}: {
  label: string
  grams: number
  percentage: number
  calories: number
  color: string
  delay?: number
}) {
  const [filled, setFilled] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 300 + delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
          <span className="font-body text-sm text-[#ede5d3]/65">{label}</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-[1.6rem] font-light leading-none text-[#ede5d3]">{grams}g</span>
          <span className="font-body text-xs text-[#ede5d3]/30">{calories} kcal</span>
        </div>
      </div>
      <div className="h-1.5 bg-[#4d7a2a]/10 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: filled ? `${percentage}%` : '0%',
            backgroundColor: color,
          }}
        />
      </div>
      <div className="flex justify-end">
        <span className="font-body text-[11px] text-[#ede5d3]/28">{percentage}%</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// RESULTS DISPLAY
// ─────────────────────────────────────────────────────────────────────────────

function ResultsDisplay({ plan }: { plan: NutritionPlan }) {
  return (
    <div className="min-h-screen bg-[#080a06]">

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#080a06]/90 backdrop-blur-xl border-b border-[#4d7a2a]/12">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="hover:opacity-70 transition-opacity">
            <Logo />
          </Link>
          <Link
            href="/questionnaire"
            className="flex items-center gap-1.5 font-body text-xs text-[#ede5d3]/35 hover:text-[#ede5d3]/65 transition-colors duration-200"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Retake Assessment
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 space-y-6">

        {/* ── Hero ── */}
        <div className="bg-[#111a09] border border-[#4d7a2a]/25 rounded-3xl p-8 md:p-10 glow-green animate-fade-in-up">
          <div className="inline-flex items-center gap-2.5 border border-[#6fa33d]/25 rounded-full px-4 py-1.5 mb-7">
            <div className="w-1.5 h-1.5 rounded-full bg-[#6fa33d]" />
            <span className="font-body text-[10px] uppercase tracking-[0.22em] text-[#6fa33d]/75">
              Your Personalised Nutrition Plan
            </span>
          </div>
          <h1 className="font-display text-[2.3rem] md:text-[3.2rem] font-light text-[#ede5d3] leading-[1.1] mb-5">
            {plan.recommendedDiet}
          </h1>
          <p className="font-body text-[#ede5d3]/52 leading-relaxed max-w-2xl text-sm md:text-base">
            {plan.dietDescription}
          </p>
        </div>

        {/* ── Calories + Macros ── */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Daily calories */}
          <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 animate-fade-in-up delay-100">
            <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-5">
              Daily Calorie Target
            </p>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-display text-[3.2rem] md:text-[3.8rem] font-light text-[#6fa33d] leading-none">
                {plan.dailyCalories.toLocaleString()}
              </span>
              <span className="font-body text-lg text-[#ede5d3]/35">kcal</span>
            </div>
            <p className="font-body text-xs text-[#ede5d3]/38 leading-relaxed">
              {plan.caloricGoalRationale}
            </p>
          </div>

          {/* Macronutrients */}
          <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 animate-fade-in-up delay-200">
            <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-6">
              Macronutrient Breakdown
            </p>
            <div className="space-y-5">
              <MacroBar
                label="Protein"
                grams={plan.macros.protein.grams}
                percentage={plan.macros.protein.percentage}
                calories={plan.macros.protein.calories}
                color="#6fa33d"
                delay={0}
              />
              <MacroBar
                label="Fat"
                grams={plan.macros.fat.grams}
                percentage={plan.macros.fat.percentage}
                calories={plan.macros.fat.calories}
                color="#c4912d"
                delay={150}
              />
              <MacroBar
                label="Carbohydrates"
                grams={plan.macros.carbohydrates.grams}
                percentage={plan.macros.carbohydrates.percentage}
                calories={plan.macros.carbohydrates.calories}
                color="#4d7a2a"
                delay={300}
              />
            </div>
          </div>
        </div>

        {/* ── Key Principles ── */}
        <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 md:p-8 animate-fade-in-up delay-200">
          <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-6">
            Key Principles
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {plan.keyPrinciples.map((principle, i) => (
              <div key={i} className="flex items-start gap-3.5">
                <div className="mt-0.5 w-6 h-6 rounded-full bg-[#4d7a2a]/18 flex items-center justify-center flex-shrink-0">
                  <span className="font-body text-[11px] text-[#6fa33d] font-semibold">{i + 1}</span>
                </div>
                <p className="font-body text-sm text-[#ede5d3]/60 leading-relaxed">{principle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Foods ── */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Recommended foods */}
          <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 animate-fade-in-up delay-300">
            <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-6">
              Foods to Prioritise
            </p>
            <div className="space-y-5">
              {plan.recommendedFoods.slice(0, 5).map((food, i) => (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#6fa33d] flex-shrink-0" />
                    <span className="font-body text-[11px] font-semibold text-[#ede5d3]/60 uppercase tracking-wider">
                      {food.category}
                    </span>
                  </div>
                  <p className="font-body text-sm text-[#ede5d3]/52 ml-3.5 leading-relaxed">
                    {food.examples.join(', ')}
                  </p>
                  {food.reason && (
                    <p className="font-body text-xs text-[#ede5d3]/28 ml-3.5 mt-0.5 italic leading-relaxed">
                      {food.reason}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">

            {/* Foods to limit */}
            <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 animate-fade-in-up delay-300">
              <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-5">
                Foods to Minimise
              </p>
              <ul className="space-y-2.5">
                {plan.foodsToLimit.map((food, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#c4912d]/55 flex-shrink-0" />
                    <span className="font-body text-sm text-[#ede5d3]/52">{food}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Meal timing */}
            <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 animate-fade-in-up delay-400">
              <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-4">
                Meal Timing
              </p>
              <p className="font-body text-sm text-[#ede5d3]/55 leading-relaxed">
                {plan.mealTiming}
              </p>
            </div>
          </div>
        </div>

        {/* ── Supplements ── */}
        {plan.supplementConsiderations && plan.supplementConsiderations.length > 0 && (
          <div className="bg-[#111a09] border border-[#4d7a2a]/20 rounded-3xl p-7 md:p-8 animate-fade-in-up delay-400">
            <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#ede5d3]/28 mb-6">
              Supplement Considerations
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {plan.supplementConsiderations.map((supp, i) => (
                <div key={i} className="border border-[#4d7a2a]/12 rounded-2xl p-4 bg-[#0e1509]">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-body text-sm font-medium text-[#ede5d3]/78">{supp.supplement}</span>
                    <span
                      className={`font-body text-[9px] uppercase tracking-wide px-2 py-0.5 rounded-full flex-shrink-0 ml-2 ${
                        supp.priority === 'essential'
                          ? 'bg-[#6fa33d]/18 text-[#6fa33d]'
                          : supp.priority === 'beneficial'
                          ? 'bg-[#c4912d]/18 text-[#c4912d]'
                          : 'bg-[#4d7a2a]/10 text-[#ede5d3]/30'
                      }`}
                    >
                      {supp.priority}
                    </span>
                  </div>
                  <p className="font-body text-xs text-[#ede5d3]/38 leading-relaxed">{supp.reason}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Personalised insights ── */}
        <div className="bg-[#0e1509] border border-[#6fa33d]/18 rounded-3xl p-8 md:p-10 animate-fade-in-up delay-400">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#4d7a2a]/18 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#6fa33d]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="font-body text-[10px] uppercase tracking-[0.22em] text-[#6fa33d]/55 mb-3">
                Personalised Insights
              </p>
              <p className="font-body text-[#ede5d3]/65 leading-relaxed text-sm md:text-base">
                {plan.personalizedInsights}
              </p>
            </div>
          </div>
        </div>

        {/* ── Research citations ── */}
        <div className="animate-fade-in-up delay-500">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-[#4d7a2a]/12" />
            <p className="font-body text-[10px] uppercase tracking-[0.28em] text-[#ede5d3]/22 flex-shrink-0">
              Research Foundation
            </p>
            <div className="flex-1 h-px bg-[#4d7a2a]/12" />
          </div>

          <div className="space-y-3">
            {plan.citations.map((cite, i) => (
              <a
                key={i}
                href={cite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 bg-[#111a09] border border-[#4d7a2a]/12 hover:border-[#4d7a2a]/38 rounded-2xl p-5 transition-all duration-200 group"
              >
                <span className="font-display text-2xl font-light text-[#4d7a2a]/35 leading-none mt-0.5 flex-shrink-0">
                  [{i + 1}]
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-body text-sm font-medium text-[#ede5d3]/72 group-hover:text-[#ede5d3] transition-colors leading-snug mb-1">
                    {cite.title}
                  </p>
                  <p className="font-body text-xs text-[#ede5d3]/32 mb-2">
                    {cite.authors} —{' '}
                    <em>{cite.journal}</em>, {cite.year}
                  </p>
                  <p className="font-body text-xs text-[#6fa33d]/55 group-hover:text-[#6fa33d]/80 transition-colors truncate mb-2">
                    {cite.url}
                  </p>
                  {cite.relevance && (
                    <p className="font-body text-xs text-[#ede5d3]/28 leading-relaxed">
                      {cite.relevance}
                    </p>
                  )}
                </div>
                <svg
                  className="w-4 h-4 text-[#4d7a2a]/35 group-hover:text-[#6fa33d]/70 transition-colors flex-shrink-0 mt-0.5"
                  fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"
                >
                  <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>

          <p className="font-body text-[10px] text-[#ede5d3]/18 text-center mt-6 leading-relaxed max-w-lg mx-auto">
            Citations are sourced from publicly available research and provided for educational purposes.
            This AI-generated plan does not replace professional medical advice.
            Always consult a qualified healthcare provider before making significant dietary changes.
          </p>
        </div>

        {/* ── App CTA ── */}
        <div className="bg-[#111a09] border border-[#4d7a2a]/22 rounded-3xl p-8 md:p-10 text-center animate-fade-in-up delay-500">
          <h2 className="font-display text-[2rem] md:text-[2.8rem] font-light text-[#ede5d3] leading-[1.1] mb-3">
            Track your plan with{' '}
            <em className="text-[#6fa33d] not-italic">BiteWise</em>
          </h2>
          <p className="font-body text-sm text-[#ede5d3]/42 mb-8 max-w-[340px] mx-auto leading-relaxed">
            Log meals, track your macros, and stay aligned with your personalised targets — all in one beautiful app.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-3 bg-[#ede5d3] text-[#080a06] rounded-2xl px-6 py-3.5 font-body font-semibold text-sm hover:bg-white transition-colors duration-200"
          >
            <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            Download on the App Store
          </a>
        </div>

      </main>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ERROR STATE
// ─────────────────────────────────────────────────────────────────────────────

function ErrorState({ type }: { type: 'no_data' | 'api_error' }) {
  const content = {
    no_data: {
      title: 'No assessment found',
      body: 'Please complete the nutrition assessment first to receive your personalised plan.',
      cta: 'Start Assessment',
      href: '/questionnaire',
    },
    api_error: {
      title: 'Something went wrong',
      body: 'We were unable to generate your nutrition plan. Please try again in a moment.',
      cta: 'Try Again',
      href: '/questionnaire',
    },
  }[type]

  return (
    <div className="min-h-screen bg-[#080a06] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-12 h-12 rounded-2xl bg-[#4d7a2a]/18 flex items-center justify-center mb-6">
        <svg className="w-6 h-6 text-[#6fa33d]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h2 className="font-display text-2xl text-[#ede5d3] mb-3">{content.title}</h2>
      <p className="font-body text-sm text-[#ede5d3]/42 mb-8 max-w-sm leading-relaxed">{content.body}</p>
      <Link
        href={content.href}
        className="inline-flex items-center gap-2 bg-[#6fa33d] text-[#080a06] rounded-xl px-6 py-3 font-body text-sm font-semibold hover:bg-[#8cc152] transition-colors duration-200"
      >
        {content.cta}
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function ResultsPage() {
  const [plan, setPlan] = useState<NutritionPlan | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<'no_data' | 'api_error' | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem('bitewise_assessment')
    if (!raw) {
      setError('no_data')
      setLoading(false)
      return
    }

    let answers: Record<string, unknown>
    try {
      answers = JSON.parse(raw)
    } catch {
      setError('no_data')
      setLoading(false)
      return
    }

    fetch(NUTRITION_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answers),
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data: NutritionPlan) => {
        setPlan(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Nutrition API error:', err)
        setError('api_error')
        setLoading(false)
      })
  }, [])

  if (loading) return <LoadingState />
  if (error) return <ErrorState type={error} />
  if (!plan) return null

  return <ResultsDisplay plan={plan} />
}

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
// SHARED NAV
// ─────────────────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#5DB82A]" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
              <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="#5DB82A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
            <span className="text-lg font-bold text-[#1A1A1A]">BiteWise</span>
          </Link>
          <Link
            href="/questionnaire"
            className="flex items-center gap-1.5 text-xs font-medium text-[#888888] hover:text-[#5DB82A] transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Retake Assessment
          </Link>
        </div>
      </div>
    </nav>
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
      setTimeout(() => { setMsgIdx(prev => (prev + 1) % messages.length); setMsgVisible(true) }, 300)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-[#F2FAE6] flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Spinner ring */}
        <div className="relative w-20 h-20 mb-10">
          <div className="absolute inset-0 rounded-full border-4 border-[#5DB82A]/15" />
          <div
            className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#5DB82A]"
            style={{ animation: 'spin 1s linear infinite' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#5DB82A]">
              <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
            </svg>
          </div>
        </div>

        <h2 className="text-2xl font-black text-[#1A1A1A] mb-3 text-center">Building Your Plan</h2>
        <p
          className="text-sm text-[#888888] text-center transition-opacity duration-300"
          style={{ opacity: msgVisible ? 1 : 0, minHeight: 22 }}
        >
          {messages[msgIdx]}
        </p>

        {/* Shimmer bar */}
        <div className="mt-8 w-48 h-1.5 bg-[#5DB82A]/15 rounded-full overflow-hidden">
          <div
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#5DB82A]/60 to-transparent rounded-full"
            style={{ animation: 'shimmer 1.8s ease-in-out infinite' }}
          />
        </div>

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes shimmer { 0% { transform: translateX(-300%); } 100% { transform: translateX(500%); } }
        `}</style>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MACRO BAR
// ─────────────────────────────────────────────────────────────────────────────

function MacroBar({ label, grams, percentage, calories, color, delay = 0 }: {
  label: string; grams: number; percentage: number; calories: number; color: string; delay?: number
}) {
  const [filled, setFilled] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 400 + delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
          <span className="text-sm font-semibold text-[#555555]">{label}</span>
        </div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-xl font-black text-[#1A1A1A]">{grams}g</span>
          <span className="text-xs text-[#AAAAAA]">{calories} kcal</span>
        </div>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: filled ? `${percentage}%` : '0%', backgroundColor: color }}
        />
      </div>
      <div className="flex justify-end">
        <span className="text-[11px] text-[#AAAAAA]">{percentage}%</span>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// RESULTS DISPLAY
// ─────────────────────────────────────────────────────────────────────────────

function ResultsDisplay({ plan }: { plan: NutritionPlan }) {
  return (
    <div className="min-h-screen bg-[#F2FAE6]">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-5">

        {/* ── Hero banner ── */}
        <div
          className="rounded-3xl p-8 md:p-10 text-white overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #1F4A0A 0%, #2d6b12 60%, #1F4A0A 100%)' }}
        >
          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#5DB82A]/10 pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-[#8FD45A]/8 pointer-events-none" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-3 py-1.5 mb-5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#8FD45A] animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/80">
                Your Personalised Nutrition Plan
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white leading-tight mb-3">
              {plan.recommendedDiet}
            </h1>
            <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
              {plan.dietDescription}
            </p>
          </div>
        </div>

        {/* ── Calories + Macros ── */}
        <div className="grid md:grid-cols-2 gap-5">

          {/* Calories card */}
          <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-4">
              Daily Calorie Target
            </p>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-5xl font-black text-[#5DB82A] leading-none">
                {plan.dailyCalories.toLocaleString()}
              </span>
              <span className="text-base font-semibold text-[#AAAAAA]">kcal / day</span>
            </div>
            <p className="text-xs text-[#888888] leading-relaxed">{plan.caloricGoalRationale}</p>
          </div>

          {/* Macros card */}
          <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-5">
              Macronutrient Breakdown
            </p>
            <div className="space-y-4">
              <MacroBar label="Protein" grams={plan.macros.protein.grams} percentage={plan.macros.protein.percentage} calories={plan.macros.protein.calories} color="#5DB82A" delay={0} />
              <MacroBar label="Fat" grams={plan.macros.fat.grams} percentage={plan.macros.fat.percentage} calories={plan.macros.fat.calories} color="#F5A623" delay={150} />
              <MacroBar label="Carbohydrates" grams={plan.macros.carbohydrates.grams} percentage={plan.macros.carbohydrates.percentage} calories={plan.macros.carbohydrates.calories} color="#1F4A0A" delay={300} />
            </div>
          </div>
        </div>

        {/* ── Key Principles ── */}
        <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-5">Key Principles</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {plan.keyPrinciples.map((principle, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#5DB82A]/12 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-[11px] font-black text-[#5DB82A]">{i + 1}</span>
                </div>
                <p className="text-sm text-[#555555] leading-relaxed">{principle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Foods ── */}
        <div className="grid md:grid-cols-2 gap-5">

          {/* Recommended */}
          <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-5">Foods to Prioritise</p>
            <div className="space-y-4">
              {plan.recommendedFoods.slice(0, 5).map((food, i) => (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[#5DB82A] flex-shrink-0" />
                    <span className="text-[11px] font-bold text-[#1F4A0A] uppercase tracking-wider">{food.category}</span>
                  </div>
                  <p className="text-sm text-[#555555] ml-4 leading-relaxed">{food.examples.join(', ')}</p>
                  {food.reason && (
                    <p className="text-xs text-[#AAAAAA] ml-4 mt-0.5 leading-relaxed">{food.reason}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            {/* Foods to limit */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-4">Foods to Minimise</p>
              <ul className="space-y-2">
                {plan.foodsToLimit.map((food, i) => (
                  <li key={i} className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full bg-[#F5A623]/70 flex-shrink-0" />
                    <span className="text-sm text-[#555555]">{food}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Meal timing */}
            <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-3">Meal Timing</p>
              <p className="text-sm text-[#555555] leading-relaxed">{plan.mealTiming}</p>
            </div>
          </div>
        </div>

        {/* ── Supplements ── */}
        {plan.supplementConsiderations?.length > 0 && (
          <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/10">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#888888] mb-5">Supplement Considerations</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
              {plan.supplementConsiderations.map((supp, i) => (
                <div key={i} className="bg-[#F2FAE6] rounded-xl p-4 border border-[#5DB82A]/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-[#1A1A1A]">{supp.supplement}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ml-2 flex-shrink-0 ${
                      supp.priority === 'essential'
                        ? 'bg-[#5DB82A]/15 text-[#2d6b12]'
                        : supp.priority === 'beneficial'
                        ? 'bg-[#F5A623]/15 text-[#b87a0a]'
                        : 'bg-gray-100 text-[#888888]'
                    }`}>
                      {supp.priority}
                    </span>
                  </div>
                  <p className="text-xs text-[#888888] leading-relaxed">{supp.reason}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Personalised insights ── */}
        <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#5DB82A]/15">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-2xl bg-[#5DB82A]/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[#5DB82A]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#5DB82A] mb-2">Personalised Insights</p>
              <p className="text-sm text-[#555555] leading-relaxed">{plan.personalizedInsights}</p>
            </div>
          </div>
        </div>

        {/* ── Research citations ── */}
        <div>
          <div className="flex items-center gap-4 mb-5">
            <div className="flex-1 h-px bg-gray-200" />
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#AAAAAA] flex-shrink-0">Research Foundation</p>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="space-y-2.5">
            {plan.citations.map((cite, i) => (
              <a
                key={i}
                href={cite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 bg-white hover:bg-[#F2FAE6] border border-gray-100 hover:border-[#5DB82A]/30 rounded-2xl p-5 transition-all duration-200 group shadow-sm"
              >
                <span className="text-lg font-black text-[#5DB82A]/40 group-hover:text-[#5DB82A]/70 transition-colors leading-none mt-0.5 flex-shrink-0 w-8">
                  [{i + 1}]
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1A1A1A] group-hover:text-[#1F4A0A] transition-colors leading-snug mb-1">
                    {cite.title}
                  </p>
                  <p className="text-xs text-[#888888] mb-1.5">
                    {cite.authors} — <em>{cite.journal}</em>, {cite.year}
                  </p>
                  <p className="text-xs text-[#5DB82A]/60 group-hover:text-[#5DB82A] transition-colors truncate">
                    {cite.url}
                  </p>
                  {cite.relevance && (
                    <p className="text-xs text-[#AAAAAA] mt-1 leading-relaxed">{cite.relevance}</p>
                  )}
                </div>
                <svg className="w-4 h-4 text-[#CCCCCC] group-hover:text-[#5DB82A] transition-colors flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>

          <p className="text-[11px] text-[#AAAAAA] text-center mt-5 leading-relaxed max-w-lg mx-auto">
            Citations are sourced from publicly available research and provided for educational purposes only.
            This AI-generated plan does not replace professional medical advice.
          </p>
        </div>

        {/* ── App CTA ── */}
        <div
          className="rounded-3xl p-8 md:p-10 text-center text-white relative overflow-hidden"
          style={{ background: '#5DB82A' }}
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/8 pointer-events-none" />
          <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-white/6 pointer-events-none" />
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-5">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-white">
                <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
              </svg>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
              Track your plan with BiteWise
            </h2>
            <p className="text-white/75 text-sm mb-7 max-w-sm mx-auto leading-relaxed">
              Log meals, track your macros, and stay aligned with your personalised targets — all in one app.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-3 bg-white text-[#1F4A0A] rounded-xl px-6 py-3.5 font-bold text-sm hover:bg-gray-50 transition-colors shadow-md"
            >
              <svg className="w-5 h-5 flex-shrink-0 fill-[#1F4A0A]" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download on the App Store
            </a>
          </div>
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
    <div className="min-h-screen bg-[#F2FAE6] flex flex-col">
      <Navbar />
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#5DB82A]/10 flex items-center justify-center mb-5">
          <svg className="w-7 h-7 text-[#5DB82A]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-black text-[#1A1A1A] mb-2">{content.title}</h2>
        <p className="text-sm text-[#888888] mb-7 max-w-sm leading-relaxed">{content.body}</p>
        <Link
          href={content.href}
          className="inline-flex items-center gap-2 bg-[#5DB82A] text-white rounded-xl px-6 py-3 font-bold text-sm hover:bg-[#4da520] transition-colors shadow-md"
        >
          {content.cta}
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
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
    if (!raw) { setError('no_data'); setLoading(false); return }

    let answers: Record<string, unknown>
    try { answers = JSON.parse(raw) }
    catch { setError('no_data'); setLoading(false); return }

    fetch(NUTRITION_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answers),
    })
      .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.json() })
      .then((data: NutritionPlan) => { setPlan(data); setLoading(false) })
      .catch(err => { console.error('Nutrition API error:', err); setError('api_error'); setLoading(false) })
  }, [])

  if (loading) return <LoadingState />
  if (error) return <ErrorState type={error} />
  if (!plan) return null
  return <ResultsDisplay plan={plan} />
}

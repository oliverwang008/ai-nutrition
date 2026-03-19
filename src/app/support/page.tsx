'use client'

import Link from 'next/link'
import { useState } from 'react'

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#5DB82A]" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
      <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="#5DB82A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

const faqs = [
  {
    q: 'How do I add a meal?',
    a: 'Tap the large "+" button on the home screen or dashboard. This opens your camera — point it at your meal and tap the shutter button. BiteWise will analyse the photo and show you the nutritional breakdown within seconds. Review and confirm the results, and the meal is added to your daily log.',
  },
  {
    q: 'Why is my AI analysis inaccurate?',
    a: 'AI meal analysis works best when the food is clearly visible and well-lit. For best results: take the photo from directly above, ensure good lighting, and avoid overlapping foods where possible. Meals with unusual presentations or very mixed dishes (like stews or curries) may be less accurate. You can edit any nutritional values manually after analysis by tapping the meal in your log.',
  },
  {
    q: 'How do I manage my subscription?',
    a: 'BiteWise subscriptions are managed through Apple. To view, upgrade, downgrade, or cancel your subscription: open the Settings app on your iPhone → tap your name → Subscriptions → find BiteWise and tap to manage it. Changes take effect at the end of your current billing period.',
  },
  {
    q: 'Is my data private?',
    a: 'Yes, absolutely. Your profile information and meal history are stored on your device only in a local database — we have no cloud storage for personal data. Meal photos are sent to our AI service for analysis but are not retained after processing. We never sell or share your personal data. See our Privacy Policy for full details.',
  },
  {
    q: 'What is the daily AI request limit?',
    a: 'BiteWise allows up to 200 AI meal analysis requests per 24-hour period. This is a generous limit designed to cover even heavy usage — most users log 3–6 meals per day. The limit resets at midnight UTC. If you reach the limit, you can still manually log meals by entering nutritional data yourself.',
  },
  {
    q: 'How do I cancel my subscription?',
    a: 'To cancel, go to Settings on your iPhone → tap your Apple ID name at the top → Subscriptions → tap BiteWise → Cancel Subscription. Your access continues until the end of the current paid period. If you are in your 3-day free trial, cancelling before the trial ends means you will not be charged. We do not offer refunds for partial subscription periods, in accordance with Apple\'s standard policy.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-[#F2FAE6] transition-colors"
      >
        <span className="font-semibold text-[#1A1A1A] text-sm sm:text-base">{q}</span>
        <span
          className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            open ? 'bg-[#5DB82A] text-white rotate-45' : 'bg-gray-100 text-[#555555]'
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-6 pb-6">
          <p className="text-[#555555] text-sm leading-relaxed border-t border-gray-100 pt-4">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <LeafIcon />
              <span className="text-xl font-bold text-[#1A1A1A]">BiteWise</span>
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-[#555555] hover:text-[#5DB82A] font-medium text-sm transition">Home</Link>
              <Link href="/privacy" className="text-[#555555] hover:text-[#5DB82A] font-medium text-sm transition">Privacy</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #1F4A0A 0%, #2d6b12 60%, #3a7a18 100%)' }} className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block bg-[#5DB82A]/20 text-[#8FD45A] text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider border border-[#5DB82A]/30">
            Support
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            We&apos;re here to help
          </h1>
          <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
            Have a question or issue? Browse the FAQ below or reach out directly — we aim to respond within 24 hours.
          </p>

          {/* Email CTA */}
          <a
            href="mailto:support@olitech.org"
            className="inline-flex items-center gap-3 bg-white text-[#1F4A0A] px-7 py-4 rounded-2xl font-bold hover:bg-[#F2FAE6] transition shadow-lg text-sm sm:text-base"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#5DB82A] flex-shrink-0">
              <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
              <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
            </svg>
            support@olitech.org
          </a>
        </div>
      </div>

      {/* Contact card */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-[#F2FAE6]">
              <div className="text-3xl mb-3">📧</div>
              <div className="font-bold text-[#1A1A1A] text-sm mb-1">Email Support</div>
              <div className="text-[#555555] text-xs leading-relaxed">
                Send us a message and we&apos;ll get back to you within 24 hours.
              </div>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-[#F2FAE6]">
              <div className="text-3xl mb-3">⚡</div>
              <div className="font-bold text-[#1A1A1A] text-sm mb-1">Fast Response</div>
              <div className="text-[#555555] text-xs leading-relaxed">
                We typically respond within a few hours during business days.
              </div>
            </div>
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-[#F2FAE6]">
              <div className="text-3xl mb-3">🔒</div>
              <div className="font-bold text-[#1A1A1A] text-sm mb-1">Privacy First</div>
              <div className="text-[#555555] text-xs leading-relaxed">
                Any data you share in support requests is kept strictly confidential.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-[#555555]">Quick answers to the most common questions.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>

        {/* Still need help */}
        <div className="mt-12 text-center bg-[#1F4A0A] rounded-3xl p-10 text-white">
          <div className="text-4xl mb-4">💬</div>
          <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
          <p className="text-white/60 text-sm mb-6 max-w-sm mx-auto">
            Can&apos;t find what you&apos;re looking for? Drop us an email and we&apos;ll help you out.
          </p>
          <a
            href="mailto:support@olitech.org"
            className="inline-flex items-center gap-2 bg-[#5DB82A] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#4aa022] transition"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
              <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
              <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
            </svg>
            Email Us
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#1F4A0A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <LeafIcon />
              <span className="text-white font-bold">BiteWise</span>
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-white/60 hover:text-white transition">Privacy Policy</Link>
              <Link href="/support" className="text-white/60 hover:text-white transition">Support</Link>
            </div>
            <p className="text-white/30 text-sm">© 2026 OliTech AI Pty Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

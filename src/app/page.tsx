'use client'

import Image from 'next/image'
import Link from 'next/link'

const APP_STORE_URL = 'https://apps.apple.com/au/app/ketodiary/id6760708018'

function AppStoreButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download BiteWise on the App Store"
      className={`inline-flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-gray-900 transition ${className}`}
    >
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
      Download on the App Store
    </a>
  )
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#5DB82A]" xmlns="http://www.w3.org/2000/svg">
      <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
      <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="#5DB82A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function IconCamera() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-[#5DB82A]">
      <path d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
    </svg>
  )
}
function IconSparkles() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-[#5DB82A]">
      <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      <path d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
    </svg>
  )
}
function IconTarget() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-[#5DB82A]">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  )
}
function IconChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-[#5DB82A]">
      <path d="M3 13.5h3.75M3 17.25h3.75M3 9.75h3.75M3 6h3.75M10.5 3v18M10.5 3l3.75 3.75M10.5 21l3.75-3.75" />
      <rect x="14.25" y="6" width="6.75" height="12" rx="1" />
      <path d="M14.25 10.5h6.75M14.25 15h6.75" />
    </svg>
  )
}
function IconLock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-[#5DB82A]">
      <path d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  )
}
function IconBolt() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-[#5DB82A]">
      <path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
  )
}

const features = [
  {
    icon: <IconCamera />,
    title: 'Snap a Photo',
    desc: 'Point your camera at any meal and let AI do the rest — no manual entry needed.',
  },
  {
    icon: <IconSparkles />,
    title: 'AI Analysis',
    desc: 'Instant calorie, protein, carb & fat breakdown powered by advanced vision AI.',
  },
  {
    icon: <IconTarget />,
    title: 'Personal Goals',
    desc: 'AI calculates your ideal daily targets based on your profile, weight, and goals.',
  },
  {
    icon: <IconChart />,
    title: 'Macro Dashboard',
    desc: 'Beautiful visual progress charts show your daily intake at a glance.',
  },
  {
    icon: <IconLock />,
    title: 'Private by Design',
    desc: 'All your data stays on your device. No cloud storage, no tracking, no compromise.',
  },
  {
    icon: <IconBolt />,
    title: 'Fast Results',
    desc: 'Nutrition data delivered in seconds — faster than typing a meal into any app.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Set Up Your Profile',
    desc: 'Enter your age, weight, height, and goals. BiteWise AI calculates your personalised daily calorie and macro targets automatically.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    alt: 'Person setting up health profile',
  },
  {
    number: '02',
    title: 'Snap Your Meal',
    desc: 'Open the app, point your camera at your food, and tap the shutter. BiteWise works with any meal — from a home-cooked salad to a restaurant plate.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    alt: 'Colourful healthy meal bowl',
  },
  {
    number: '03',
    title: 'Get Your Nutrition',
    desc: 'In seconds, see a full breakdown of calories, protein, carbs, and fats. Your daily progress updates instantly on the dashboard.',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    alt: 'Nutrition tracking and healthy food',
  },
]

const faqItems = [
  {
    question: 'What is BiteWise?',
    answer:
      'BiteWise is an AI-powered nutrition tracking app for iPhone. Snap a photo of any meal and our AI instantly calculates calories, protein, carbs, and fat — no manual entry needed. It supports all major dietary approaches including keto, intermittent fasting, Mediterranean, high-protein, and plant-based diets.',
  },
  {
    question: 'How does the AI calorie tracker work?',
    answer:
      'BiteWise uses advanced computer vision AI to recognise food items in your photo and estimate portion sizes. Within seconds it returns a detailed macro breakdown — calories, protein, carbohydrates, and fat. Results are stored privately on your device; nothing is sent to the cloud.',
  },
  {
    question: 'Is BiteWise good for tracking a keto diet?',
    answer:
      'Yes. BiteWise is ideal for keto and low-carb diets. It tracks net carbs, fat, and protein at every meal and shows your daily macro progress on a visual dashboard. Set a custom fat/protein/carb ratio that matches your keto targets and BiteWise will keep you on track.',
  },
  {
    question: 'Can I use BiteWise for intermittent fasting?',
    answer:
      'Absolutely. BiteWise calculates your daily calorie and macro targets regardless of your eating window. Many users combine it with 16:8, 18:6, or OMAD protocols — simply log meals whenever you eat and the dashboard shows your remaining targets for the day.',
  },
  {
    question: 'Is my nutrition data private?',
    answer:
      'Your data never leaves your iPhone. All meal logs, photos, and progress data are stored locally on your device using on-device AI processing. BiteWise does not use cloud storage or share your data with third parties.',
  },
  {
    question: 'How accurate is the AI food analysis?',
    answer:
      'BiteWise uses state-of-the-art vision AI trained on millions of food images. Accuracy improves with clear, well-lit photos. For packaged foods, the AI can often read nutrition labels directly. While no automated nutrition tracker is 100% precise, BiteWise is consistently among the fastest and most accurate photo-based calorie counters available.',
  },
  {
    question: 'Is there a free trial?',
    answer:
      'Yes. Every subscription plan includes a 3-day free trial with full access to all features. You also get 1 free meal analysis with no subscription required so you can try the AI before committing. Cancel any time — no hidden fees.',
  },
  {
    question: 'What iPhone do I need to run BiteWise?',
    answer:
      'BiteWise requires iOS 16.0 or later. It is compatible with iPhone, iPad, and iPod touch. The app is optimised for the latest iPhone models but runs well on devices as far back as iPhone 8.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'BiteWise — AI Nutrition Tracker',
      operatingSystem: 'iOS',
      applicationCategory: 'HealthApplication',
      description:
        'AI-powered nutrition tracking app. Snap a photo of any meal and get instant calorie and macro analysis. Supports keto, intermittent fasting, Mediterranean and more.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'AUD',
        description: '3-day free trial included',
      },
      url: APP_STORE_URL,
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        ratingCount: '500',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ── NAVBAR ── */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <LeafIcon />
              <span className="text-xl font-bold text-[#1A1A1A]">BiteWise</span>
            </Link>

            {/* Nav links */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[#555555] hover:text-[#5DB82A] font-medium transition text-sm">
                Features
              </a>
              <a href="#pricing" className="text-[#555555] hover:text-[#5DB82A] font-medium transition text-sm">
                Pricing
              </a>
              <Link href="/questionnaire" className="text-[#555555] hover:text-[#5DB82A] font-medium transition text-sm">
                Nutrition Plan
              </Link>
              <Link href="/support" className="text-[#555555] hover:text-[#5DB82A] font-medium transition text-sm">
                Support
              </Link>
              <Link href="/privacy" className="text-[#555555] hover:text-[#5DB82A] font-medium transition text-sm">
                Privacy
              </Link>
            </div>

            {/* Download CTA */}
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download BiteWise on the App Store"
              className="inline-flex items-center gap-2 bg-[#F5A623] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#e09510] transition shadow-sm"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1F4A0A 0%, #2d6b12 50%, #1F4A0A 100%)' }}
      >
        {/* Decorative background circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10" style={{ background: '#5DB82A' }} />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-10" style={{ background: '#8FD45A' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5" style={{ background: '#5DB82A' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 border border-white/20">
                <span className="w-2 h-2 rounded-full bg-[#8FD45A] animate-pulse" />
                AI-Powered Nutrition Tracking
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
                Track Your Meals
                <br />
                <span className="text-[#8FD45A]">with a Photo</span>
              </h1>
              <p className="text-lg text-white/75 leading-relaxed mb-10 max-w-lg">
                Point your camera at any meal and get an instant AI breakdown of calories, protein, carbs, and fat.
                Reach your nutrition goals without the guesswork.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start">
                <AppStoreButton />
                <div className="text-white/60 text-sm flex items-center gap-2 py-3">
                  <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#8FD45A] flex-shrink-0">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  3-day free trial &mdash; no commitment
                </div>
              </div>

            </div>

            {/* Right: Image */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Glow ring */}
                <div
                  className="absolute inset-0 rounded-full scale-110 blur-2xl opacity-30"
                  style={{ background: '#5DB82A' }}
                />
                {/* Image container */}
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80"
                    alt="Colourful healthy salad bowl"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F2FAE6] flex items-center justify-center"><IconSparkles /></div>
                  <div>
                    <div className="text-xs text-[#555555] font-medium">AI analysed</div>
                    <div className="text-sm font-bold text-[#1A1A1A]">487 kcal · 32g protein</div>
                  </div>
                </div>
                {/* Floating badge 2 */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2">
                  <IconBolt />
                  <div>
                    <div className="text-xs font-bold text-[#1A1A1A]">Instant</div>
                    <div className="text-xs text-[#555555]">2.1 seconds</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-20 lg:py-28" style={{ background: '#F2FAE6' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#5DB82A]/10 text-[#5DB82A] text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
              Everything you need
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] mb-4">
              Smart nutrition tracking,
              <br />
              <span className="text-[#5DB82A]">finally made simple</span>
            </h2>
            <p className="text-[#555555] text-lg max-w-2xl mx-auto">
              No more guessing. No more typing. BiteWise brings together everything you need to track
              your nutrition effortlessly.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow border border-[#5DB82A]/10 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F2FAE6] flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">{f.title}</h3>
                <p className="text-[#555555] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#5DB82A]/10 text-[#5DB82A] text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
              How it works
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] mb-4">
              Three steps to
              <br />
              <span className="text-[#5DB82A]">better nutrition</span>
            </h2>
            <p className="text-[#555555] text-lg max-w-xl mx-auto">
              From setup to insight in under a minute. BiteWise is built for real life.
            </p>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${idx % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
              >
                {/* Text */}
                <div className={idx % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="text-7xl font-black text-[#5DB82A]/15 leading-none mb-2 select-none">
                    {step.number}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] mb-4 -mt-4">
                    {step.title}
                  </h3>
                  <p className="text-[#555555] text-lg leading-relaxed">{step.desc}</p>
                  {idx === 2 && (
                    <div className="mt-8">
                      <AppStoreButton />
                    </div>
                  )}
                </div>

                {/* Image */}
                <div className={idx % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="relative aspect-square rounded-3xl overflow-hidden shadow-lg max-w-md mx-auto lg:mx-0">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-0 rounded-3xl"
                      style={{ background: 'linear-gradient(135deg, rgba(93,184,42,0.15) 0%, transparent 60%)' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 lg:py-28" style={{ background: '#1F4A0A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-block bg-white/10 text-white/80 text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider border border-white/20">
              Simple pricing
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
              Start free.
              <br />
              <span className="text-[#8FD45A]">Upgrade when you&apos;re ready.</span>
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              Every plan includes a 3-day free trial. No credit card surprises. Cancel any time.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Annual Plan — Highlighted */}
            <div className="relative rounded-3xl border-2 border-[#F5A623] bg-white/5 backdrop-blur p-8 flex flex-col">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#F5A623] text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest whitespace-nowrap">
                Best Value · Save 50%
              </div>
              <div className="mb-6 pt-2">
                <h3 className="text-xl font-bold text-white mb-1">Annual Plan</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">$59.99</span>
                  <span className="text-white/50 text-sm">/year</span>
                </div>
                <div className="text-[#8FD45A] font-semibold text-sm mt-1">~$5 per month</div>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  'Unlimited AI meal analysis',
                  'Full macro dashboard',
                  'Personal goal setting',
                  'Priority AI processing',
                  '3-day free trial',
                  'Cancel anytime',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/80 text-sm">
                    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-[#8FD45A] flex-shrink-0">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-[#F5A623] text-white py-3.5 rounded-2xl font-bold hover:bg-[#e09510] transition text-sm"
              >
                Start Free Trial
              </a>
            </div>

            {/* 3-Month Plan */}
            <div className="rounded-3xl border border-white/15 bg-white/5 backdrop-blur p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">3-Month Plan</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">$29.99</span>
                  <span className="text-white/50 text-sm">/3 months</span>
                </div>
                <div className="text-white/50 font-semibold text-sm mt-1">~$10 per month</div>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {[
                  'Unlimited AI meal analysis',
                  'Full macro dashboard',
                  'Personal goal setting',
                  'Standard AI processing',
                  '3-day free trial',
                  'Cancel anytime',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-white/80 text-sm">
                    <svg viewBox="0 0 20 20" className="w-5 h-5 fill-[#5DB82A] flex-shrink-0">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center border border-white/30 text-white py-3.5 rounded-2xl font-bold hover:bg-white/10 transition text-sm"
              >
                Start Free Trial
              </a>
            </div>
          </div>

          {/* Free tier note */}
          <p className="text-center text-white/40 text-sm mt-8">
            New? Get 1 free meal analysis — no subscription required to try.
          </p>
        </div>
      </section>

      {/* ── DOWNLOAD CTA ── */}
      <section className="py-20 lg:py-24" style={{ background: '#5DB82A' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
                <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Ready to eat smarter?
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
            Join thousands of users who have transformed their relationship with food. Download BiteWise today.
          </p>
          <AppStoreButton className="mx-auto !bg-white !text-[#1A1A1A] hover:!bg-gray-100" />
          <p className="text-white/60 text-sm mt-5">iOS 16.0+ required · Free to download</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 lg:py-28 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="inline-block bg-[#5DB82A]/10 text-[#5DB82A] text-xs font-bold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wider">
              FAQ
            </div>
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-black text-[#1A1A1A] mb-4">
              Frequently asked questions
            </h2>
            <p className="text-[#555555] text-lg">
              Everything you need to know about BiteWise and AI nutrition tracking.
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {faqItems.map((item) => (
              <details key={item.question} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                  <h3 className="text-base font-semibold text-[#1A1A1A] group-open:text-[#5DB82A] transition-colors">
                    {item.question}
                  </h3>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full border border-gray-200 group-open:border-[#5DB82A] flex items-center justify-center transition-colors">
                    <svg
                      viewBox="0 0 12 12"
                      className="w-3 h-3 text-gray-400 group-open:text-[#5DB82A] group-open:rotate-180 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M2 4l4 4 4-4" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 text-[#555555] text-sm leading-relaxed pr-8">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[#555555] text-sm mb-4">Still have questions?</p>
            <Link
              href="/support"
              className="inline-flex items-center gap-2 text-[#5DB82A] font-semibold text-sm hover:underline"
            >
              Contact Support →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#1F4A0A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
            {/* Logo & tagline */}
            <div>
              <Link href="/" className="flex items-center gap-2 mb-3">
                <LeafIcon />
                <span className="text-xl font-bold text-white">BiteWise</span>
              </Link>
              <p className="text-white/50 text-sm max-w-xs">
                AI-powered nutrition tracking. Snap a photo, know your macros.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-12">
              <div>
                <h4 className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">App</h4>
                <div className="space-y-2">
                  <a href="#features" className="block text-white/60 hover:text-white text-sm transition">Features</a>
                  <a href="#pricing" className="block text-white/60 hover:text-white text-sm transition">Pricing</a>
                  <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="block text-white/60 hover:text-white text-sm transition">Download</a>
                </div>
              </div>
              <div>
                <h4 className="text-white/30 text-xs font-semibold uppercase tracking-widest mb-3">Legal</h4>
                <div className="space-y-2">
                  <Link href="/privacy" className="block text-white/60 hover:text-white text-sm transition">Privacy Policy</Link>
                  <Link href="/support" className="block text-white/60 hover:text-white text-sm transition">Support</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-8 text-center">
            <p className="text-white/30 text-sm">© 2026 OliTech AI Pty Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

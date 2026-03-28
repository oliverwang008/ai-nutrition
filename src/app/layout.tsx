import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://getbitewise.web.app'),
  title: {
    default: 'BiteWise — AI Nutrition & Calorie Tracker',
    template: '%s | BiteWise',
  },
  description:
    'Track your nutrition by snapping a photo of any meal. BiteWise uses AI to instantly analyse calories, protein, carbs & fat. Supports keto, intermittent fasting, Mediterranean, high-protein and more. Free 3-day trial.',
  keywords: [
    'AI nutrition tracking',
    'calorie tracker app',
    'macro tracker',
    'keto diet app',
    'keto tracker',
    'ketogenic diet tracker',
    'keto diary',
    'intermittent fasting tracker',
    'meal photo tracker',
    'AI calorie counter',
    'food diary app',
    'nutrition app iOS',
    'weight loss app',
    'diet tracking app',
    'protein tracker',
    'BiteWise',
    'photo calorie counter',
    'personalised nutrition plan',
  ],
  openGraph: {
    title: 'BiteWise — AI Nutrition & Calorie Tracker',
    description:
      'Snap a photo of any meal and get an instant AI breakdown of calories, protein, carbs & fat. Supports keto, intermittent fasting, Mediterranean & more. Free 3-day trial.',
    type: 'website',
    locale: 'en_AU',
    siteName: 'BiteWise',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BiteWise — AI Nutrition & Calorie Tracker',
    description:
      'Snap a photo. Get instant calories, protein & macros from AI. Supports keto, intermittent fasting & more diets.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}

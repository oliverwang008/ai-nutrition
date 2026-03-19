import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BiteWise — AI Nutrition Tracking',
  description: 'Track your meals with a photo. BiteWise uses AI to instantly analyse calories, protein, carbs and fat — all stored privately on your device.',
  keywords: 'nutrition tracking, AI meal analysis, calorie counter, macro tracker, iOS app, diet tracker',
  openGraph: {
    title: 'BiteWise — AI Nutrition Tracking',
    description: 'Snap a photo. Get instant nutrition facts. Track your macros with AI.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

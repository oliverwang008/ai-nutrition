import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Free Personalised Nutrition Quiz — Find Your Ideal Diet Plan',
  description:
    'Answer 11 questions and get a free personalised nutrition plan with custom macro targets calculated by AI. Discover whether keto, intermittent fasting, Mediterranean, high-protein, or another diet is right for you — based on your goals, body, and lifestyle.',
  keywords: [
    'free nutrition quiz',
    'personalized nutrition plan',
    'diet quiz',
    'keto diet quiz',
    'what diet is right for me',
    'free keto meal plan',
    'macro calculator',
    'intermittent fasting quiz',
    'calorie calculator',
    'weight loss quiz',
    'nutrition assessment',
    'best diet for me',
    'keto macro calculator',
    'free meal plan generator',
    'AI nutrition plan',
  ],
  openGraph: {
    title: 'Free Personalised Nutrition Quiz — Find Your Ideal Diet Plan | BiteWise',
    description:
      'Answer 11 questions and receive a free AI-generated nutrition plan with daily calorie targets, macro splits, recommended foods, and supplement guidance — tailored to your body and goals.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free Personalised Nutrition Quiz | BiteWise',
    description:
      'Discover your ideal diet — keto, intermittent fasting, Mediterranean & more. Free, 2 minutes, AI-powered.',
  },
}

export default function QuestionnaireLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

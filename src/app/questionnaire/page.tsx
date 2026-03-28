'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface Option {
  value: string
  label: string
  description?: string
}

interface QuestionDef {
  id: string
  step: string
  title: string
  subtitle?: string
  options: Option[]
  multiSelect?: boolean
  noneValues?: string[]
}

type Answers = Record<string, string | string[]>

// ─────────────────────────────────────────────────────────────────────────────
// QUESTIONS
// ─────────────────────────────────────────────────────────────────────────────

const Q: Record<string, QuestionDef> = {
  diet_choice: {
    id: 'diet_choice',
    step: 'Dietary Approach',
    title: 'What dietary approach are you interested in?',
    subtitle: "Pick one you already have in mind, or choose the last option and we'll recommend the right fit based on your goals.",
    options: [
      { value: 'intermittent_fasting', label: 'Intermittent Fasting', description: '#1 most searched diet globally — time-restricted eating windows' },
      { value: 'high_protein', label: 'High Protein Diet', description: 'Fastest-growing diet intent — prioritise protein for fat loss or muscle' },
      { value: 'keto', label: 'Ketogenic (Keto)', description: 'High fat, very low carb — enters fat-burning ketosis' },
      { value: 'mediterranean', label: 'Mediterranean Diet', description: 'Ranked #1 overall diet by U.S. News 7 years running' },
      { value: 'anti_inflammatory', label: 'Anti-Inflammatory Diet', description: 'Reduce chronic inflammation — top search for PCOS, autoimmune & joint health' },
      { value: 'carnivore', label: 'Carnivore / Animal-Based', description: '+94% search growth in 2024 — meat, fish, eggs, zero plants' },
      { value: 'plant_based', label: 'Plant-Based / Vegan', description: 'Whole foods, minimal or zero animal products' },
      { value: 'not_sure', label: "I'm Not Sure Yet", description: "Answer a few more questions and we'll recommend your best fit" },
    ],
  },

  if_protocol: {
    id: 'if_protocol',
    step: 'Fasting Protocol',
    title: 'Which intermittent fasting protocol interests you most?',
    subtitle: 'Each window suits a different lifestyle — pick what feels achievable.',
    options: [
      { value: 'sixteen_eight', label: '16:8', description: 'Fast 16 hrs, eat within 8 hrs — the most popular and beginner-friendly' },
      { value: 'eighteen_six', label: '18:6', description: 'Fast 18 hrs, eat within 6 hrs — moderate intensity, strong fat-loss results' },
      { value: 'five_two', label: '5:2 Method', description: '5 normal days + 2 low-calorie days (~500 kcal) — flexible weekly rhythm' },
      { value: 'omad', label: 'OMAD (One Meal a Day)', description: 'Maximum fasting window — intense but simple' },
      { value: 'not_sure_if', label: 'Help me choose', description: 'Recommend the best protocol based on my lifestyle and goals' },
    ],
  },

  high_protein_goal: {
    id: 'high_protein_goal',
    step: 'Your Goal',
    title: 'What is your main goal with a high protein diet?',
    subtitle: '71% of Americans are now actively tracking protein — help us tailor your exact targets.',
    options: [
      { value: 'build_muscle', label: 'Build Muscle & Strength', description: 'Maximise lean mass gains alongside resistance training' },
      { value: 'fat_loss_muscle', label: 'Lose Fat While Keeping Muscle', description: 'Body recomposition — drop weight without sacrificing strength' },
      { value: 'hunger_control', label: 'Manage Hunger & Reduce Cravings', description: 'Protein keeps you fuller longer — fewer cravings and snacking' },
      { value: 'athletic_recovery', label: 'Athletic Performance & Recovery', description: 'Fuel and repair muscles faster after training' },
      { value: 'healthy_aging', label: 'Healthy Ageing & Prevent Muscle Loss', description: 'Counter sarcopenia and maintain strength as you age' },
      { value: 'metabolic_boost', label: 'Boost Metabolism & Energy', description: 'Protein has the highest thermic effect — burns more calories digesting' },
    ],
  },

  keto_goal: {
    id: 'keto_goal',
    step: 'Your Goal',
    title: 'What is your primary goal with keto?',
    subtitle: 'This calibrates your exact fat/protein/carb split and caloric target.',
    options: [
      { value: 'weight_loss', label: 'Weight Loss & Fat Burning', description: 'Use ketosis to mobilise and burn stored body fat' },
      { value: 'blood_sugar', label: 'Blood Sugar & Insulin Control', description: 'Stabilise glucose, improve insulin sensitivity, manage Type 2 diabetes' },
      { value: 'mental_clarity', label: 'Mental Clarity & Sustained Energy', description: 'Eliminate brain fog — ketones are a cleaner fuel for the brain' },
      { value: 'athletic', label: 'Athletic Performance & Body Composition', description: 'Fat-adapted endurance, better recovery, lower body fat percentage' },
      { value: 'neurological', label: 'Neurological Health', description: 'Therapeutic ketosis for epilepsy, migraine, or neuroprotection' },
      { value: 'metabolic_health', label: 'Metabolic Health & Longevity', description: 'Improve cholesterol, triglycerides, and long-term metabolic markers' },
    ],
  },

  med_goal: {
    id: 'med_goal',
    step: 'Your Goal',
    title: 'What is your primary goal with the Mediterranean diet?',
    subtitle: "The most doctor-recommended diet in the world — let's tailor it to your specific outcome.",
    options: [
      { value: 'heart_health', label: 'Heart Health & Longevity', description: 'Clinically proven to reduce cardiovascular risk and early mortality' },
      { value: 'weight_management', label: 'Sustainable Weight Loss', description: 'Achieve a healthy weight without deprivation or strict calorie counting' },
      { value: 'anti_inflammatory', label: 'Reduce Inflammation', description: 'Polyphenols, olive oil, and omega-3s work together to lower inflammation' },
      { value: 'brain_health', label: 'Brain Health & Dementia Prevention', description: "MIND-aligned eating shown to reduce Alzheimer's risk" },
      { value: 'blood_sugar', label: 'Blood Sugar & Diabetes Management', description: 'Low-glycemic Mediterranean foods regulate glucose effectively' },
      { value: 'gut_microbiome', label: 'Gut Health & Microbiome Diversity', description: 'Fibre-rich plants and fermented foods build a thriving gut microbiome' },
    ],
  },

  anti_inflammatory_goal: {
    id: 'anti_inflammatory_goal',
    step: 'Your Goal',
    title: 'What is driving your interest in an anti-inflammatory diet?',
    subtitle: 'Anti-inflammatory eating is highly tailored — your specific condition shapes every food recommendation.',
    options: [
      { value: 'pcos_hormones', label: 'PCOS or Hormonal Imbalance', description: 'The #1 reason people search anti-inflammatory diets — insulin & hormone regulation' },
      { value: 'joint_pain', label: 'Joint Pain, Arthritis or Autoimmune', description: 'Reduce systemic inflammation driving chronic pain and flares' },
      { value: 'gut_health', label: 'Gut Health & Digestive Issues', description: "Heal leaky gut, IBS, IBD, or Crohn's through food" },
      { value: 'skin_health', label: 'Skin Health (Acne, Eczema, Psoriasis)', description: 'Inflammation-driven skin conditions often respond strongly to diet' },
      { value: 'chronic_disease', label: 'Prevent Chronic Disease & Cancer Risk', description: 'Long-term anti-inflammatory eating is linked to reduced cancer and metabolic disease risk' },
      { value: 'energy_brain', label: 'Fatigue, Brain Fog & Mental Health', description: 'Neuroinflammation is increasingly linked to depression, anxiety, and low energy' },
    ],
  },

  carnivore_goal: {
    id: 'carnivore_goal',
    step: 'Your Goal',
    title: 'What is your main reason for trying a carnivore diet?',
    subtitle: 'Carnivore is highly elimination-focused — your goal determines exactly how strict your protocol should be.',
    options: [
      { value: 'weight_fat_loss', label: 'Rapid Weight Loss & Fat Burning', description: 'Zero-carb, high satiety eating for aggressive fat loss' },
      { value: 'eliminate_sensitivities', label: 'Eliminate Food Sensitivities', description: 'Identify and remove plant antigens, lectins, or oxalates driving symptoms' },
      { value: 'autoimmune_inflammation', label: 'Autoimmune & Inflammation Relief', description: 'Strict elimination to calm chronic inflammation and autoimmune flares' },
      { value: 'mental_clarity', label: 'Mental Clarity & Mood Stability', description: 'High saturated fat and B12 shown to support neurotransmitter production' },
      { value: 'simplify_eating', label: 'Simplify Eating & Cut Processed Food', description: 'The simplest possible eating protocol — zero decision fatigue' },
      { value: 'strength_performance', label: 'Strength, Muscle & Athletic Performance', description: 'Maximum protein from animal sources for body composition goals' },
    ],
  },

  vegan_approach: {
    id: 'vegan_approach',
    step: 'Your Approach',
    title: 'How would you describe your plant-based approach?',
    subtitle: 'This determines how we account for protein completeness and key nutrient gaps.',
    options: [
      { value: 'flexitarian', label: 'Flexitarian', description: 'Mostly plants with occasional meat or fish — the most searched plant-based pattern' },
      { value: 'vegetarian', label: 'Vegetarian', description: 'No meat, includes dairy and/or eggs (lacto-ovo)' },
      { value: 'fully_vegan', label: 'Fully Vegan', description: 'Zero animal products — strict whole-food plant nutrition' },
      { value: 'wfpb', label: 'Whole Food Plant-Based (WFPB)', description: 'Unprocessed plants only — no refined oils, added sugars, or processed foods' },
    ],
  },

  general_goal: {
    id: 'general_goal',
    step: 'Your Goal',
    title: 'What is your primary health goal right now?',
    subtitle: "We'll match you to the diet with the strongest evidence for your specific outcome.",
    options: [
      { value: 'lose_weight_fat', label: 'Lose Weight & Burn Fat', description: 'The #1 diet-related search globally — achieve a sustainable calorie deficit' },
      { value: 'build_muscle_protein', label: 'Build Muscle & Increase Protein', description: 'Fastest-growing 2024–2025 intent — gain lean mass and strength' },
      { value: 'blood_sugar_insulin', label: 'Control Blood Sugar & Insulin', description: 'Manage Type 2 diabetes, pre-diabetes, or insulin resistance' },
      { value: 'inflammation_gut', label: 'Reduce Inflammation & Heal Gut', description: 'Trending combination — address chronic inflammation and digestive health together' },
      { value: 'heart_longevity', label: 'Heart Health & Longevity', description: 'Lower cholesterol, blood pressure, and cardiovascular risk long-term' },
      { value: 'hormones_energy', label: 'Hormone Balance & Energy', description: 'Growing search for PCOS, thyroid, cortisol, and adrenal fatigue support' },
    ],
  },

  lifestyle_habits: {
    id: 'lifestyle_habits',
    step: 'Your Habits',
    title: 'Which best describes how you eat right now?',
    subtitle: 'This helps us avoid recommending a diet that clashes with your real-life eating patterns.',
    options: [
      { value: 'high_carb_processed', label: 'Mostly carbs, fast food, or snacks', description: 'Bread, pasta, takeaway, processed snacks — carb-dominant eating' },
      { value: 'balanced_not_working', label: 'Fairly balanced but not getting results', description: 'Eating reasonably well but not seeing the outcomes you want' },
      { value: 'meat_protein_heavy', label: 'Heavy on meat and protein already', description: 'Animal proteins and fats form the core of most meals' },
      { value: 'plant_forward', label: 'Lots of vegetables, fruits, and whole grains', description: 'Already eat a plant-forward, nutrient-dense diet' },
      { value: 'skip_irregular', label: 'Skip meals or eat at irregular times', description: 'Busy schedule — no set pattern, often eating late or missing meals' },
      { value: 'social_restaurant', label: 'Frequent dining out or social eating', description: 'Social occasions and restaurants drive most food choices' },
    ],
  },

  sex: {
    id: 'sex',
    step: 'About You',
    title: 'What is your biological sex?',
    subtitle: 'Used to accurately calculate your metabolic rate and hormonal nutritional needs.',
    options: [
      { value: 'male', label: 'Male', description: 'Higher baseline caloric needs, more testosterone-driven muscle mass' },
      { value: 'female', label: 'Female', description: 'Different hormonal profile, unique micronutrient priorities' },
    ],
  },

  age: {
    id: 'age',
    step: 'About You',
    title: 'What is your age range?',
    subtitle: 'Metabolic rate and nutritional needs shift meaningfully with age.',
    options: [
      { value: 'under_18', label: 'Under 18' },
      { value: '18_24', label: '18–24 years' },
      { value: '25_34', label: '25–34 years' },
      { value: '35_44', label: '35–44 years' },
      { value: '45_54', label: '45–54 years' },
      { value: '55_64', label: '55–64 years' },
      { value: '65_plus', label: '65 years or older' },
    ],
  },

  height: {
    id: 'height',
    step: 'About You',
    title: 'How tall are you?',
    subtitle: 'Combined with your weight, this calculates your exact baseline energy needs.',
    options: [
      { value: 'under_152', label: "Under 5'0\"", description: 'Below 152 cm' },
      { value: '152_160', label: "5'0\" – 5'3\"", description: '152–160 cm' },
      { value: '163_168', label: "5'4\" – 5'6\"", description: '163–168 cm' },
      { value: '170_175', label: "5'7\" – 5'9\"", description: '170–175 cm' },
      { value: '178_183', label: "5'10\" – 6'0\"", description: '178–183 cm' },
      { value: 'over_183', label: "Over 6'0\"", description: 'Above 183 cm' },
    ],
  },

  weight: {
    id: 'weight',
    step: 'About You',
    title: 'What is your current weight range?',
    options: [
      { value: 'under_50kg', label: 'Under 110 lbs', description: 'Below 50 kg' },
      { value: '50_59kg', label: '110–130 lbs', description: '50–59 kg' },
      { value: '60_68kg', label: '131–150 lbs', description: '60–68 kg' },
      { value: '69_77kg', label: '151–170 lbs', description: '69–77 kg' },
      { value: '78_86kg', label: '171–190 lbs', description: '78–86 kg' },
      { value: '87_95kg', label: '191–210 lbs', description: '87–95 kg' },
      { value: '96_104kg', label: '211–230 lbs', description: '96–104 kg' },
      { value: 'over_105kg', label: 'Over 230 lbs', description: 'Above 105 kg' },
    ],
  },

  activity: {
    id: 'activity',
    step: 'Your Lifestyle',
    title: 'How active are you on a typical day?',
    subtitle: 'Be honest — your activity level directly determines how many calories you burn daily.',
    options: [
      { value: 'sedentary', label: 'Sedentary', description: 'Desk job or mostly sitting, little to no exercise' },
      { value: 'lightly_active', label: 'Lightly Active', description: 'Light exercise 1–3 days/week or a daily 20–30 min walk' },
      { value: 'moderately_active', label: 'Moderately Active', description: 'Moderate exercise 3–5 days per week' },
      { value: 'very_active', label: 'Very Active', description: 'Hard exercise 6–7 days/week or a physically demanding job' },
      { value: 'extremely_active', label: 'Extremely Active', description: 'Intense daily training, competitive athlete, or very hard physical labour' },
    ],
  },

  health_goals: {
    id: 'health_goals',
    step: 'Health Goals',
    title: 'Which health outcomes matter most to you?',
    subtitle: 'Select all that apply — the more you choose, the more precise your plan.',
    multiSelect: true,
    options: [
      { value: 'weight_loss', label: 'Lose weight & burn fat' },
      { value: 'muscle_gain', label: 'Build muscle & boost protein' },
      { value: 'blood_sugar', label: 'Control blood sugar & insulin' },
      { value: 'gut_health', label: 'Improve gut health & digestion' },
      { value: 'reduce_inflammation', label: 'Reduce inflammation & pain' },
      { value: 'hormone_balance', label: 'Balance hormones (PCOS, thyroid)' },
      { value: 'heart_health', label: 'Heart health & longevity' },
      { value: 'better_energy', label: 'More energy & mental clarity' },
      { value: 'brain_health', label: 'Brain health & memory' },
      { value: 'better_sleep', label: 'Better sleep & stress recovery' },
    ],
  },

  health_conditions: {
    id: 'health_conditions',
    step: 'Health Profile',
    title: 'Do you have any of the following health conditions?',
    subtitle: 'This helps us flag important safety considerations and dietary adjustments.',
    multiSelect: true,
    noneValues: ['none', 'prefer_not_to_say'],
    options: [
      { value: 'type2_diabetes', label: 'Type 2 Diabetes or Pre-diabetes' },
      { value: 'cardiovascular', label: 'Cardiovascular disease' },
      { value: 'hypertension', label: 'High blood pressure (Hypertension)' },
      { value: 'thyroid', label: 'Thyroid condition' },
      { value: 'pcos', label: 'PCOS (Polycystic Ovary Syndrome)' },
      { value: 'digestive', label: "Digestive issues (IBS, Crohn's, IBD)" },
      { value: 'none', label: 'None of the above' },
      { value: 'prefer_not_to_say', label: 'Prefer not to say' },
    ],
  },

  food_restrictions: {
    id: 'food_restrictions',
    step: 'Food Profile',
    title: 'Any food allergies or dietary restrictions?',
    subtitle: 'Select all that apply so we can exclude unsuitable recommendations.',
    multiSelect: true,
    noneValues: ['none'],
    options: [
      { value: 'gluten_free', label: 'Gluten-free / Celiac disease' },
      { value: 'lactose', label: 'Lactose intolerant' },
      { value: 'nut_allergy', label: 'Tree nut allergy' },
      { value: 'shellfish', label: 'Shellfish allergy' },
      { value: 'soy', label: 'Soy allergy or intolerance' },
      { value: 'halal', label: 'Halal' },
      { value: 'kosher', label: 'Kosher' },
      { value: 'none', label: 'No restrictions' },
    ],
  },

  meal_frequency: {
    id: 'meal_frequency',
    step: 'Meal Habits',
    title: 'How many meals per day do you prefer?',
    subtitle: 'This shapes how we distribute your daily nutrition targets across the day.',
    options: [
      { value: 'one_meal', label: '1 meal (OMAD)', description: 'All nutrition concentrated in a single sitting' },
      { value: 'two_meals', label: '2 meals', description: 'Typically a larger brunch and dinner' },
      { value: 'three_meals', label: '3 meals', description: 'Traditional breakfast, lunch, and dinner' },
      { value: 'four_five', label: '4–5 smaller meals', description: 'Frequent smaller portions throughout the day' },
      { value: 'flexible', label: 'Flexible / No preference', description: 'Varies day to day depending on schedule' },
    ],
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// FLOW LOGIC
// ─────────────────────────────────────────────────────────────────────────────

function getNextId(currentId: string, answers: Answers): string | null {
  switch (currentId) {
    case 'diet_choice': {
      const c = answers.diet_choice as string
      if (c === 'intermittent_fasting') return 'if_protocol'
      if (c === 'high_protein')         return 'high_protein_goal'
      if (c === 'keto')                 return 'keto_goal'
      if (c === 'mediterranean')        return 'med_goal'
      if (c === 'anti_inflammatory')    return 'anti_inflammatory_goal'
      if (c === 'carnivore')            return 'carnivore_goal'
      if (c === 'plant_based')          return 'vegan_approach'
      return 'general_goal'
    }
    case 'if_protocol':
    case 'high_protein_goal':
    case 'keto_goal':
    case 'med_goal':
    case 'anti_inflammatory_goal':
    case 'carnivore_goal':
    case 'vegan_approach':
      return 'sex'
    case 'general_goal':
      return 'lifestyle_habits'
    case 'lifestyle_habits':
      return 'sex'
    case 'sex':      return 'age'
    case 'age':      return 'height'
    case 'height':   return 'weight'
    case 'weight':   return 'activity'
    case 'activity': return 'health_goals'
    case 'health_goals':      return 'health_conditions'
    case 'health_conditions': return 'food_restrictions'
    case 'food_restrictions': return 'meal_frequency'
    case 'meal_frequency':    return null
    default: return null
  }
}

function getTotalSteps(answers: Answers): number {
  return answers.diet_choice === 'not_sure' ? 12 : 11
}

// ─────────────────────────────────────────────────────────────────────────────
// SHARED NAV
// ─────────────────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-[#5DB82A]" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 8C8 10 5.9 16.17 3.82 19.5L5.71 21l1-1.29C7.71 18.45 10 17 13 17c6 0 9-4 9-10-2 0-4 1-5 1z" />
              <path d="M3.83 19.5C5.08 18.09 7.04 17 10 17" stroke="#5DB82A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>
            <span className="text-lg font-bold text-[#1A1A1A]">BiteWise</span>
          </Link>
          <span className="text-xs font-semibold text-[#888888] uppercase tracking-widest">
            Nutrition Assessment
          </span>
        </div>
      </div>
    </nav>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────

const trustPoints = [
  { icon: '✓', text: '100% free — no account required' },
  { icon: '✓', text: 'Takes about 2 minutes' },
  { icon: '✓', text: 'AI-personalised macro targets' },
  { icon: '✓', text: 'Covers 7 diets: keto, IF, Mediterranean & more' },
]

function QuestionnaireIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-[#F2FAE6] flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="w-full max-w-xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#5DB82A]/10 text-[#5DB82A] text-xs font-bold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#5DB82A] animate-pulse" />
            Free AI Nutrition Assessment
          </div>

          {/* H1 — primary SEO heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1A1A1A] leading-tight mb-4">
            Discover Your Perfect<br />
            <span className="text-[#5DB82A]">Nutrition Plan — Free</span>
          </h1>

          <p className="text-[#555555] text-lg leading-relaxed mb-8 max-w-lg mx-auto">
            Answer 11 quick questions and receive a personalised diet plan with
            custom daily calorie targets, macro splits, and food recommendations
            — calculated by AI and backed by nutrition science.
          </p>

          {/* Trust points */}
          <ul className="inline-flex flex-col gap-2 text-left mb-10" aria-label="What you get">
            {trustPoints.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-sm text-[#333]">
                <span className="w-5 h-5 rounded-full bg-[#5DB82A] text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                  {p.icon}
                </span>
                {p.text}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <button
            onClick={onStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#5DB82A] text-white px-10 py-4 rounded-2xl font-bold text-base hover:bg-[#4da322] transition shadow-lg shadow-[#5DB82A]/25"
          >
            Start My Free Assessment
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
            </svg>
          </button>

          <p className="text-xs text-[#AAAAAA] mt-4">
            Supports keto · intermittent fasting · Mediterranean · high-protein · plant-based · anti-inflammatory · carnivore
          </p>
        </div>
      </main>
    </div>
  )
}

export default function QuestionnairePage() {
  const router = useRouter()
  const [started, setStarted] = useState(false)
  const [history, setHistory] = useState<string[]>(['diet_choice'])
  const [answers, setAnswers] = useState<Answers>({})
  const [pendingAnswer, setPendingAnswer] = useState<string | string[]>('')
  const [visible, setVisible] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const currentId = history[history.length - 1]
  const question = Q[currentId]
  const isMulti = !!question?.multiSelect

  useEffect(() => {
    const saved = answers[currentId]
    setPendingAnswer(saved !== undefined ? saved : isMulti ? [] : '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId])

  const totalSteps = getTotalSteps(answers)
  const stepNumber = history.length
  const progress = (stepNumber / totalSteps) * 100

  const canProceed = isMulti
    ? (pendingAnswer as string[]).length > 0
    : (pendingAnswer as string) !== ''

  const transition = (callback: () => void) => {
    setVisible(false)
    setTimeout(() => { callback(); setVisible(true) }, 240)
  }

  const handleNext = () => {
    if (!canProceed || submitting) return
    const newAnswers = { ...answers, [currentId]: pendingAnswer }
    setAnswers(newAnswers)
    const nextId = getNextId(currentId, newAnswers)

    if (nextId === null) {
      setSubmitting(true)
      setVisible(false)
      setTimeout(() => {
        localStorage.setItem('bitewise_assessment', JSON.stringify(newAnswers))
        router.push('/results')
      }, 300)
    } else {
      transition(() => {
        setHistory(prev => [...prev, nextId])
        const nextQ = Q[nextId]
        setPendingAnswer(nextQ?.multiSelect ? [] : '')
      })
    }
  }

  const handleBack = () => {
    if (history.length <= 1) return
    transition(() => setHistory(prev => prev.slice(0, -1)))
  }

  const handleSingleSelect = (value: string) => setPendingAnswer(value)

  const handleMultiToggle = (value: string) => {
    const current = pendingAnswer as string[]
    const noneVals = question?.noneValues || []
    if (noneVals.includes(value)) {
      setPendingAnswer(current.includes(value) ? [] : [value])
    } else {
      const withoutNone = current.filter(v => !noneVals.includes(v))
      setPendingAnswer(
        withoutNone.includes(value)
          ? withoutNone.filter(v => v !== value)
          : [...withoutNone, value]
      )
    }
  }

  if (!started) return <QuestionnaireIntro onStart={() => setStarted(true)} />

  if (!question) return null

  const isLastQuestion = getNextId(currentId, { ...answers, [currentId]: pendingAnswer }) === null

  return (
    <div className="min-h-screen bg-[#F2FAE6] flex flex-col">
      <Navbar />

      {/* ── Green progress bar ── */}
      <div className="h-1 bg-gray-100">
        <div
          className="h-full bg-[#5DB82A] transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col items-center px-4 pt-10 pb-36">
        <div className="w-full max-w-2xl">

          {/* Step badge + dots */}
          <div
            className="mb-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(10px)',
              transition: 'opacity 240ms ease, transform 240ms ease',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 bg-[#5DB82A]/10 text-[#5DB82A] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5DB82A]" />
                {question.step}
              </span>
              <span className="text-xs text-[#888888] tabular-nums font-medium">
                {stepNumber} / {totalSteps}
              </span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: i < stepNumber ? '#5DB82A' : '#D1E8C0' }}
                />
              ))}
            </div>
          </div>

          {/* Question */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 240ms ease 20ms, transform 240ms ease 20ms',
            }}
          >
            <h1 className="text-2xl sm:text-3xl font-black text-[#1A1A1A] leading-tight mb-2">
              {question.title}
            </h1>
            {question.subtitle && (
              <p className="text-sm text-[#555555] leading-relaxed mb-7 max-w-lg">
                {question.subtitle}
              </p>
            )}
            {!question.subtitle && <div className="mb-7" />}
          </div>

          {/* Options */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            {question.options.map((option, idx) => {
              const isSelected = isMulti
                ? (pendingAnswer as string[]).includes(option.value)
                : pendingAnswer === option.value

              return (
                <button
                  key={option.value}
                  onClick={() => isMulti ? handleMultiToggle(option.value) : handleSingleSelect(option.value)}
                  className={`
                    text-left rounded-2xl border-2 p-4 transition-all duration-150 cursor-pointer group
                    ${isSelected
                      ? 'border-[#5DB82A] bg-[#5DB82A]/8 shadow-sm'
                      : 'border-transparent bg-white hover:border-[#5DB82A]/30 hover:shadow-sm'
                    }
                  `}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(6px)',
                    transition: `opacity 240ms ease ${60 + idx * 25}ms, transform 240ms ease ${60 + idx * 25}ms, border-color 150ms, box-shadow 150ms`,
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Indicator */}
                    <div
                      className={`
                        mt-0.5 flex-shrink-0 w-5 h-5 border-2 transition-all duration-150 flex items-center justify-center
                        ${isMulti ? 'rounded-md' : 'rounded-full'}
                        ${isSelected
                          ? 'bg-[#5DB82A] border-[#5DB82A]'
                          : 'border-[#CCCCCC] bg-white group-hover:border-[#5DB82A]/60'
                        }
                      `}
                    >
                      {isSelected && (
                        isMulti ? (
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 12 12" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 6l3 3 5-5" />
                          </svg>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className={`text-sm font-semibold leading-snug block transition-colors duration-150 ${
                        isSelected ? 'text-[#1F4A0A]' : 'text-[#1A1A1A] group-hover:text-[#1F4A0A]'
                      }`}>
                        {option.label}
                      </span>
                      {option.description && (
                        <span className="text-xs text-[#888888] mt-0.5 leading-relaxed block">
                          {option.description}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {isMulti && (
            <p
              className="text-xs text-[#AAAAAA] mt-4 text-center"
              style={{ opacity: visible ? 1 : 0, transition: 'opacity 240ms ease 180ms' }}
            >
              Select all that apply
            </p>
          )}
        </div>
      </main>

      {/* ── Bottom navigation bar ── */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between gap-4">

          <button
            onClick={handleBack}
            disabled={history.length <= 1}
            className="flex items-center gap-2 text-sm font-medium text-[#888888] hover:text-[#555555] transition-colors disabled:opacity-0 disabled:pointer-events-none"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed || submitting}
            className={`
              flex items-center gap-2 text-sm font-bold rounded-xl px-8 py-3 transition-all duration-200
              ${canProceed && !submitting
                ? 'bg-[#5DB82A] text-white hover:bg-[#4da520] shadow-md shadow-[#5DB82A]/25'
                : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }
            `}
          >
            {submitting ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : isLastQuestion ? (
              <>
                Generate My Plan
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            ) : (
              <>
                Continue
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

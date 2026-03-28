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

// Options are ordered by Google search volume / growth trend (2024–2025 data)
// Sources: Google Trends, Glimpse, KeySearch, U.S. News Best Diets, IFIC surveys
const Q: Record<string, QuestionDef> = {
  diet_choice: {
    id: 'diet_choice',
    step: 'Dietary Approach',
    title: 'What dietary approach are you interested in?',
    subtitle: 'Pick one you already have in mind, or choose the last option and we\'ll recommend the right fit based on your goals.',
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
      { value: 'not_sure_if', label: 'Help me choose', description: "Recommend the best protocol based on my lifestyle and goals" },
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
    subtitle: 'The most doctor-recommended diet in the world — let\'s tailor it to your specific outcome.',
    options: [
      { value: 'heart_health', label: 'Heart Health & Longevity', description: 'Clinically proven to reduce cardiovascular risk and early mortality' },
      { value: 'weight_management', label: 'Sustainable Weight Loss', description: 'Achieve a healthy weight without deprivation or strict calorie counting' },
      { value: 'anti_inflammatory', label: 'Reduce Inflammation', description: 'Polyphenols, olive oil, and omega-3s work together to lower inflammation' },
      { value: 'brain_health', label: 'Brain Health & Dementia Prevention', description: 'MIND-aligned eating shown to reduce Alzheimer\'s risk' },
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
      { value: 'gut_health', label: 'Gut Health & Digestive Issues', description: 'Heal leaky gut, IBS, IBD, or Crohn\'s through food' },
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
    subtitle: "This helps us avoid recommending a diet that clashes with your real-life eating patterns.",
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
      return 'general_goal' // not_sure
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
// MAIN PAGE
// ─────────────────────────────────────────────────────────────────────────────

export default function QuestionnairePage() {
  const router = useRouter()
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
    if (saved !== undefined) {
      setPendingAnswer(saved)
    } else {
      setPendingAnswer(isMulti ? [] : '')
    }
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
    setTimeout(() => {
      callback()
      setVisible(true)
    }, 260)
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
    transition(() => {
      setHistory(prev => prev.slice(0, -1))
    })
  }

  const handleSingleSelect = (value: string) => {
    setPendingAnswer(value)
  }

  const handleMultiToggle = (value: string) => {
    const current = pendingAnswer as string[]
    const noneVals = question?.noneValues || []

    if (noneVals.includes(value)) {
      setPendingAnswer(current.includes(value) ? [] : [value])
    } else {
      const withoutNone = current.filter(v => !noneVals.includes(v))
      if (withoutNone.includes(value)) {
        setPendingAnswer(withoutNone.filter(v => v !== value))
      } else {
        setPendingAnswer([...withoutNone, value])
      }
    }
  }

  if (!question) return null

  const isLastQuestion = getNextId(currentId, { ...answers, [currentId]: pendingAnswer }) === null
  const numOptions = question.options.length

  return (
    <div className="min-h-screen bg-[#080a06] flex flex-col">

      {/* ── Header ────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#080a06]/90 backdrop-blur-xl border-b border-[#4d7a2a]/12">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="hover:opacity-70 transition-opacity">
            <Logo />
          </Link>
          <span className="font-body text-[11px] text-[#ede5d3]/25 uppercase tracking-[0.22em]">
            Nutrition Assessment
          </span>
        </div>
        {/* Progress bar */}
        <div className="h-px bg-[#4d7a2a]/12">
          <div
            className="h-full bg-[#6fa33d] transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* ── Main content ──────────────────────────── */}
      <main className="flex-1 flex flex-col items-center px-6 pt-10 pb-32">
        <div className="w-full max-w-2xl">

          {/* Step indicator */}
          <div
            className="mb-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(12px)',
              transition: 'opacity 260ms ease, transform 260ms ease',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-body text-[11px] uppercase tracking-[0.25em] text-[#6fa33d]/65">
                {question.step}
              </span>
              <span className="font-body text-[11px] text-[#ede5d3]/22 tabular-nums">
                {stepNumber} / {totalSteps}
              </span>
            </div>
            <div className="flex gap-1.5">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className="h-px flex-1 transition-colors duration-500"
                  style={{
                    backgroundColor: i < stepNumber ? '#6fa33d' : 'rgba(77,122,42,0.18)',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Question title */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(14px)',
              transition: 'opacity 260ms ease, transform 260ms ease',
              transitionDelay: visible ? '30ms' : '0ms',
            }}
          >
            <h1 className="font-display text-[1.85rem] md:text-[2.5rem] font-light text-[#ede5d3] leading-[1.18] mb-3">
              {question.title}
            </h1>
            {question.subtitle && (
              <p className="font-body text-sm text-[#ede5d3]/42 leading-relaxed mb-8 max-w-lg">
                {question.subtitle}
              </p>
            )}
            {!question.subtitle && <div className="mb-8" />}
          </div>

          {/* Options grid */}
          <div
            className={`grid gap-2.5 ${
              numOptions === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {question.options.map((option, idx) => {
              const isSelected = isMulti
                ? (pendingAnswer as string[]).includes(option.value)
                : pendingAnswer === option.value

              return (
                <button
                  key={option.value}
                  onClick={() =>
                    isMulti
                      ? handleMultiToggle(option.value)
                      : handleSingleSelect(option.value)
                  }
                  className={`
                    relative text-left rounded-2xl border p-4 transition-all duration-200 cursor-pointer group
                    ${isSelected
                      ? 'border-[#6fa33d] bg-[#4d7a2a]/15'
                      : 'border-[#4d7a2a]/18 bg-[#111a09] hover:border-[#4d7a2a]/45 hover:bg-[#1c2a11]'
                    }
                  `}
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(8px)',
                    transition: `opacity 260ms ease ${70 + idx * 28}ms, transform 260ms ease ${70 + idx * 28}ms, border-color 150ms, background-color 150ms`,
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Selection indicator */}
                    <div
                      className={`
                        mt-0.5 flex-shrink-0 w-[18px] h-[18px] border transition-all duration-150 flex items-center justify-center
                        ${isMulti ? 'rounded-md' : 'rounded-full'}
                        ${isSelected
                          ? 'bg-[#6fa33d] border-[#6fa33d]'
                          : 'border-[#4d7a2a]/38 bg-transparent group-hover:border-[#4d7a2a]/65'
                        }
                      `}
                    >
                      {isSelected && (
                        isMulti ? (
                          <svg className="w-2.5 h-2.5 text-[#080a06]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 12 12" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 6l3 3 5-5" />
                          </svg>
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-[#080a06]" />
                        )
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className={`font-body text-sm font-medium leading-snug block transition-colors duration-150 ${
                        isSelected ? 'text-[#ede5d3]' : 'text-[#ede5d3]/75 group-hover:text-[#ede5d3]/90'
                      }`}>
                        {option.label}
                      </span>
                      {option.description && (
                        <span className="font-body text-xs text-[#ede5d3]/32 mt-0.5 leading-relaxed block">
                          {option.description}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Multi-select hint */}
          {isMulti && (
            <p
              className="font-body text-xs text-[#ede5d3]/22 mt-4 text-center"
              style={{
                opacity: visible ? 1 : 0,
                transition: 'opacity 260ms ease 200ms',
              }}
            >
              Select all that apply
            </p>
          )}
        </div>
      </main>

      {/* ── Navigation bar ────────────────────────── */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-[#080a06]/96 backdrop-blur-xl border-t border-[#4d7a2a]/12"
        style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 260ms ease',
        }}
      >
        <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between gap-4">

          {/* Back */}
          <button
            onClick={handleBack}
            disabled={history.length <= 1}
            className="flex items-center gap-2 font-body text-sm text-[#ede5d3]/38 hover:text-[#ede5d3]/65 transition-colors duration-200 disabled:opacity-0 disabled:pointer-events-none"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back
          </button>

          {/* Continue / Generate */}
          <button
            onClick={handleNext}
            disabled={!canProceed || submitting}
            className={`
              flex items-center gap-2.5 font-body text-sm font-semibold rounded-xl px-7 py-3
              transition-all duration-200
              ${canProceed && !submitting
                ? 'bg-[#6fa33d] text-[#080a06] hover:bg-[#8cc152] shadow-lg shadow-[#6fa33d]/20'
                : 'bg-[#111a09] text-[#ede5d3]/22 border border-[#4d7a2a]/15 cursor-not-allowed'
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
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </>
            ) : (
              <>
                Continue
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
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

export type GoalCategory = 'FAT_LOSS' | 'MUSCLE_GAIN' | 'RECOMPOSITION' | 'EXECUTIVE_PEAK' | 'STRENGTH';

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  category: GoalCategory;
  durationWeeks: number;
  intensity: 'High' | 'Extreme' | 'Elite VIP';
  rating: number;
  enrolledCount: number;
  description: string;
  targetAudience: string[];
  keyFeatures: string[];
  price: number;
  originalPrice: number;
  tag?: string;
  image: string;
  curriculum: {
    phase: string;
    focus: string;
    details: string;
  }[];
  sampleMealPlan: string[];
}

export interface Transformation {
  id: string;
  name: string;
  age: number;
  profession: string;
  category: GoalCategory;
  durationWeeks: number;
  weightBefore: number; // in kg
  weightAfter: number;  // in kg
  bodyFatBefore: number; // %
  bodyFatAfter: number;  // %
  imageBefore: string;
  imageAfter: string;
  quote: string;
  rating: number;
  verified: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  title: string;
  location: string;
  image: string;
  rating: number;
  videoThumbnail?: string;
  videoDuration?: string;
  text: string;
  badge: string;
  resultMetric: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  popular?: boolean;
  priceMonthly: number;
  priceQuarterly: number;
  priceAnnual: number;
  savings: string;
  features: string[];
  notIncluded?: string[];
  ctaText: string;
  goldAccent?: boolean;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  goal: string;
  experience: string;
  budget: string;
  status: 'NEW' | 'CONTACTED' | 'QUALIFIED' | 'ENROLLED' | 'ARCHIVED';
  createdAt: string;
}

export interface FAQItem {
  id: string;
  category: 'COACHING' | 'NUTRITION' | 'RESULTS' | 'PRICING';
  question: string;
  answer: string;
}

export interface AIAnalysisResult {
  headline: string;
  overview: string;
  calorieStrategy: string;
  trainingStrategy: string;
  nutritionRule: string;
  estimatedTimeframe: string;
  royalAdvice: string;
}

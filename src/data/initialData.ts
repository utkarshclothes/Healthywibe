import { Program, Transformation, Testimonial, PricingPlan, FAQItem, Lead } from '../types';

export const FOUNDER_DATA = {
  name: "Vikram 'Maharaja' Singh",
  title: "Founder & Executive Head Coach",
  bio: "Former Olympic strength consultant & IFBB Pro mentor with 14+ years of elite human performance engineering. Vikram has transformed over 4,500 high-net-worth clients, CEOs, royalty, and professional athletes across 28 countries.",
  stats: [
    { label: "Lives Transformed", value: "4,500+" },
    { label: "Success Guarantee Rate", value: "99.4%" },
    { label: "Total Fat Reduced", value: "32,000+ kg" },
    { label: "Years of Master Coaching", value: "14+" }
  ],
  achievements: [
    "IFBB Pro Master Strength & Conditioning Specialist",
    "Advisor to Fortune 500 C-Suite Executives & Global Royalty",
    "Featured in Men's Health, GQ, Vogue Fitness & Bodybuilding Weekly",
    "Custom Bio-Hacking & Metabolic Recomposition Pioneer"
  ],
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  gymImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
};

export const INITIAL_PROGRAMS: Program[] = [
  {
    id: "prog-fat-loss",
    title: "ROYAL FAT LOSS SHRED",
    subtitle: "Accelerated Visceral & Subcutaneous Lipolysis Protocol",
    category: "FAT_LOSS",
    durationWeeks: 12,
    intensity: "High",
    rating: 4.98,
    enrolledCount: 1840,
    price: 499,
    originalPrice: 899,
    tag: "MOST POPULAR",
    description: "Designed for high performers seeking a rapid, lean transformation without muscle mass loss, cognitive brain fog, or extreme starvation diets.",
    targetAudience: ["Busy Professionals", "Fast-Track Body Recomp", "Overcoming Stubborn Belly Fat"],
    keyFeatures: [
      "Dynamic Caloric Wave Modulation",
      "Hormonal Optimization & Sleep Protocol",
      "Custom Macro Blueprint (No Boring Chicken & Rice)",
      "Daily Direct WhatsApp Coach Access"
    ],
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80",
    curriculum: [
      { phase: "Weeks 1-3: Metabolic Reset", focus: "Cellular Inflammation Reduction", details: "Eliminating gut bloat, fixing insulin response, establishing baseline lifts." },
      { phase: "Weeks 4-8: Accelerated Lipolysis", focus: "Targeted Fat Mobilization", details: "Caloric wave cycles, Zone-2 cardio integration, metabolic density supersets." },
      { phase: "Weeks 9-12: Peak Shred & Vascularity", focus: "Final Subcutaneous Water Shedding", details: "Macro refinement, peak photo readiness, long-term maintenance blueprint." }
    ],
    sampleMealPlan: [
      "Meal 1: Organic Grass-Fed Steak & Whole Egg Omelet with Avocado",
      "Meal 2: Wild Alaskan Salmon with Roasted Asparagus & Jasmine Rice",
      "Meal 3: Whey Isolate Shake + Organic Dark Chocolate & Berries",
      "Meal 4: Grilled Chicken Breast with Quinoa & Steamed Broccoli"
    ]
  },
  {
    id: "prog-hypertrophy",
    title: "HYPERTROPHY MASTERY",
    subtitle: "Skeletal Muscle Density & Aesthetic V-Taper Engineering",
    category: "MUSCLE_GAIN",
    durationWeeks: 16,
    intensity: "Extreme",
    rating: 4.99,
    enrolledCount: 1420,
    price: 599,
    originalPrice: 999,
    tag: "MASS & DENSITY",
    description: "Scientific mechanical tension & sarcoplasmic hypertrophy periodization designed to stack clean lean mass while sculpting an aesthetic golden-era physique.",
    targetAudience: ["Skinny-Fat Hardgainers", "Experienced Lifters Stuck at Plateaus", "Aesthetic V-Taper Seekers"],
    keyFeatures: [
      "RPE & Mechanical Tension Periodization",
      "Custom Anabolic Macro Surplus Protocol",
      "Form Video Critique & Biomechanical Adjustments",
      "Supplement & Recovery Bio-Hacks"
    ],
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    curriculum: [
      { phase: "Weeks 1-4: Foundation & Progressive Overload", focus: "Neural Adaptation", details: "Establishing 5-rep & 8-rep baselines on compound movements." },
      { phase: "Weeks 5-10: Sarcoplasmic Expansion", focus: "Volume & Pump Acceleration", details: "Rest-pause sets, drop sets, tension-focused mechanical angles." },
      { phase: "Weeks 11-16: Peak Density & Sculpting", focus: "Lagging Muscle Group Refinement", details: "Targeting upper chest, lateral delts, and lats for 3D aesthetic frame." }
    ],
    sampleMealPlan: [
      "Meal 1: 4 Whole Pasture Eggs + Oats with Raw Honey & Blueberries",
      "Meal 2: Grass-fed Ground Beef (85/15) + Sweet Potato & Olive Oil",
      "Meal 3: Pre-Workout Cream of Rice + Whey Isolate + Banana",
      "Meal 4: Grilled Tiger Prawns + Basmati Rice + Sautéed Spinach"
    ]
  },
  {
    id: "prog-executive",
    title: "EXECUTIVE PEAK PERFORMANCE",
    subtitle: "Minimal-Time High-Impact Physique & Cognitive Protocol",
    category: "EXECUTIVE_PEAK",
    durationWeeks: 12,
    intensity: "Elite VIP",
    rating: 5.0,
    enrolledCount: 890,
    price: 899,
    originalPrice: 1499,
    tag: "VIP EXECUTIVES",
    description: "Custom built for C-suite executives, founders, and busy travelers who demand maximum physiological and cognitive output in under 45 minutes a day.",
    targetAudience: ["CEOs & Business Owners", "Frequent Airport Travelers", "High-Stress Professionals"],
    keyFeatures: [
      "3x / Week 45-Minute Compound Workouts",
      "Hotel & Travel Gym Workout Modifiers",
      "Dining Out & Business Lunch Survival Guide",
      "1-on-1 Weekly VIP Bio-Feedback Strategy Call"
    ],
    image: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?auto=format&fit=crop&w=800&q=80",
    curriculum: [
      { phase: "Phase 1: Executive Energy Reset", focus: "Cortisol Balance & Sleep Architecture", details: "Optimizing morning circadian rhythms and evening sleep depth." },
      { phase: "Phase 2: Lean Recomposition", focus: "High-Yield Density Workouts", details: "Maximizing muscle tension in 40-minute express time blocks." },
      { phase: "Phase 3: Sustained Peak State", focus: "Autopilot Lifestyle Systems", details: "Automation of meals, travel protocols, and zero-effort maintenance." }
    ],
    sampleMealPlan: [
      "Meal 1: Executive Black Coffee + Grass-Fed Collagen & MCT Oil",
      "Meal 2: High-Protein Bistro Bowl (Chicken/Salmon, Avocado, Leafy Greens)",
      "Meal 3: Handcrafted Artisanal Beef Jerky + Macadamia Nuts",
      "Meal 4: Filet Mignon Steak + Grilled Asparagus + Glass of Organic Red Wine"
    ]
  },
  {
    id: "prog-strength",
    title: "OLYMPIC STRENGTH & POWER",
    subtitle: "Raw Force Output, Explosive Speed & Kinetic Integrity",
    category: "STRENGTH",
    durationWeeks: 12,
    intensity: "Extreme",
    rating: 4.97,
    enrolledCount: 650,
    price: 549,
    originalPrice: 899,
    tag: "RAW POWER",
    description: "Unleash explosive athletic force, increase 1RM numbers on squat, bench, and deadlift while bulletproofing your joints against injuries.",
    targetAudience: ["Powerlifters & Athletes", "Martial Artists", "Strength Enthusiasts"],
    keyFeatures: [
      "Conjugate & Wave Periodization",
      "Velocity-Based Training Principles",
      "Joint & Tendon Armor Protocol",
      "Max Effort & Dynamic Effort Split"
    ],
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    curriculum: [
      { phase: "Phase 1: Hypertrophy & Tendon Prep", focus: "Connective Tissue Fortification", details: "High-volume accessory movements to strengthen elbows, knees, and lower back." },
      { phase: "Phase 2: Max Effort Ramp-Up", focus: "Central Nervous System Drive", details: "Heavy singles and doubles at 88-95% 1RM." },
      { phase: "Phase 3: Peak Competition Taper", focus: "Maximum Explosive Force", details: "CNS deload followed by new personal record (PR) testing week." }
    ],
    sampleMealPlan: [
      "Meal 1: 5 Pasture Eggs + Sourdough Toast + Grass-Fed Butter",
      "Meal 2: Double Beef Smash Patty Bowl + Jasmine Rice",
      "Meal 3: Intra-workout Cluster Dextrin + Essential Amino Acids",
      "Meal 4: Slow-cooked Lamb Shank + Roasted Potatoes + Beetroot Salad"
    ]
  }
];

export const INITIAL_TRANSFORMATIONS: Transformation[] = [
  {
    id: "trans-1",
    name: "Aarav Mehta",
    age: 34,
    profession: "Managing Director, Tech Ventures",
    category: "FAT_LOSS",
    durationWeeks: 12,
    weightBefore: 94.5,
    weightAfter: 76.2,
    bodyFatBefore: 28.5,
    bodyFatAfter: 11.2,
    imageBefore: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80",
    quote: "MAHRAJA didn't just change my body; it doubled my energy in boardroom meetings. Down 18kg of pure fat while keeping every bit of muscle.",
    rating: 5,
    verified: true
  },
  {
    id: "trans-2",
    name: "Elena Rostova",
    age: 29,
    profession: "Venture Partner & Triathlete",
    category: "RECOMPOSITION",
    durationWeeks: 16,
    weightBefore: 68.0,
    weightAfter: 61.5,
    bodyFatBefore: 26.0,
    bodyFatAfter: 15.8,
    imageBefore: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    quote: "The personalized nutrition plan and weekly video check-ins were world class. My core strength and lean muscle tone are better than in my early 20s.",
    rating: 5,
    verified: true
  },
  {
    id: "trans-3",
    name: "Rohan Kapoor",
    age: 41,
    profession: "Founder, Fintech Global",
    category: "EXECUTIVE_PEAK",
    durationWeeks: 12,
    weightBefore: 88.0,
    weightAfter: 78.5,
    bodyFatBefore: 24.0,
    bodyFatAfter: 12.0,
    imageBefore: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80",
    quote: "Working 70 hours a week, I thought a shredded 6-pack was impossible. Vikram showed me how 45-minute smart sessions beat 2 hours of senseless grinding.",
    rating: 5,
    verified: true
  },
  {
    id: "trans-4",
    name: "Karan Sharma",
    age: 26,
    profession: "Senior Software Engineer",
    category: "MUSCLE_GAIN",
    durationWeeks: 20,
    weightBefore: 62.0,
    weightAfter: 76.8,
    bodyFatBefore: 12.0,
    bodyFatAfter: 11.5,
    imageBefore: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80",
    imageAfter: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80",
    quote: "Added 14.8kg of solid rock muscle frame! I spent 3 years getting nowhere; MAHRAJA unlocked my true genetic potential in 5 months.",
    rating: 5,
    verified: true
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    clientName: "David Sterling",
    title: "Chief Investment Officer",
    location: "London, UK",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    videoDuration: "1:42",
    text: "The VIP 1-on-1 coaching is worth every single pound. The precision bio-feedback and tailored macro delivery were unlike any trainer I've hired in Mayfair.",
    badge: "VIP Coaching Client",
    resultMetric: "-14kg Body Fat | +4kg Lean Muscle"
  },
  {
    id: "test-2",
    clientName: "Priya Nair",
    title: "Creative Director",
    location: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    videoDuration: "2:15",
    text: "MAHRAJA gave me the exact step-by-step roadmap for my wedding photoshoot. The daily accountability over WhatsApp kept me 100% locked in.",
    badge: "12-Week Shred Graduate",
    resultMetric: "-11% Body Fat | 6-Pack Abs Sculpted"
  },
  {
    id: "test-3",
    clientName: "Marcus Vance",
    title: "Pro Athlete & Entrepreneur",
    location: "Miami, USA",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    videoDuration: "1:10",
    text: "If you want elite level athletic conditioning without compromising longevity, Vikram is the gold standard. He lives and breathes perfection.",
    badge: "Elite Athlete Coaching",
    resultMetric: "+35kg Bench Press | 100% Joint Health"
  }
];

export const INITIAL_PRICING: PricingPlan[] = [
  {
    id: "plan-monthly",
    name: "ROYAL MONTHLY",
    tagline: "Flexibility with Full Access to MAHRAJA Ecosystem",
    priceMonthly: 199,
    priceQuarterly: 169,
    priceAnnual: 139,
    savings: "Save up to 30%",
    features: [
      "Custom Macro & Meal Plan (Updated Monthly)",
      "Full Workout App & Video Exercise Library",
      "Weekly Progress & Body Composition Audit",
      "Standard WhatsApp Support Response (within 12h)",
      "Access to Private MAHRAJA Elite Community"
    ],
    ctaText: "Start Monthly Access"
  },
  {
    id: "plan-shred",
    name: "12-WEEK TRANSFORMATION",
    tagline: "The Guaranteed Complete Physical & Mindset Overhaul",
    popular: true,
    goldAccent: true,
    priceMonthly: 499,
    priceQuarterly: 429,
    priceAnnual: 349,
    savings: "GUARANTEED RESULTS OR 100% REFUND",
    features: [
      "Everything in Royal Monthly",
      "100% Customized Recomposition Blueprint",
      "Direct 1-on-1 Video Form Critiques",
      "Daily WhatsApp Direct Coach Access",
      "Custom Bio-Hacking & Sleep Protocol",
      "Dining Out & Travel Travel Survival Guide",
      "100% Guaranteed Transformation Promise"
    ],
    ctaText: "Claim Your Transformation"
  },
  {
    id: "plan-vip",
    name: "ELITE 1-ON-1 VIP COHO",
    tagline: "Unrestricted White-Glove Coaching directly with Founder Vikram",
    priceMonthly: 999,
    priceQuarterly: 849,
    priceAnnual: 699,
    savings: "LIMITED TO 10 CLIENTS WORLDWIDE",
    features: [
      "Direct 1-on-1 Coaching with Founder Vikram",
      "24/7 Priority VIP WhatsApp Call Access",
      "Weekly 30-Min Strategy Zoom Calls",
      "Custom Restaurant Menu Curation",
      "Bloodwork & Metabolic Marker Analysis",
      "In-Person Training Session Option (Dubai/London)",
      "Exclusive MAHRAJA Luxury Apparel Kit"
    ],
    ctaText: "Apply For VIP Coaching"
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    category: "RESULTS",
    question: "How fast will I see visible results with MAHRAJA?",
    answer: "Most clients notice visible changes in energy, decreased bloating, and muscle fullness within the first 7 to 10 days. Measurable body fat reduction and structural muscle definition become dramatically apparent by week 3 and 4."
  },
  {
    id: "faq-2",
    category: "COACHING",
    question: "Is this program suitable if I travel frequently for business?",
    answer: "Yes, 40% of MAHRAJA clients are international C-suite executives and frequent flyers. We build customized hotel gym workouts, bodyweight fallback plans, and provide direct restaurant menu guidance wherever you land."
  },
  {
    id: "faq-3",
    category: "NUTRITION",
    question: "Do I have to give up delicious food or drink boring shakes?",
    answer: "Absolutely not. We reject outdated starvation diets. We construct gourmet high-protein meal plans using whole, nutrient-dense foods (steaks, seafood, fragrant rice, organic dairy, berries) tailored specifically to your taste preferences."
  },
  {
    id: "faq-4",
    category: "PRICING",
    question: "What is the MAHRAJA 100% Transformation Guarantee?",
    answer: "If you follow our 12-Week Transformation protocol as prescribed (submitting check-ins and following workouts) and do not achieve a dramatic physical transformation, we will either extend your coaching for free until you do, or refund 100% of your investment."
  },
  {
    id: "faq-5",
    category: "COACHING",
    question: "How does online coaching compare to an in-person personal trainer?",
    answer: "An in-person trainer only watches you count reps 2 hours a week. MAHRAJA online coaching optimizes the other 166 hours of your week — your nutrition, sleep, recovery, stress management, progressive overload progression, and mindset."
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: "LEAD-991",
    name: "Siddharth Malhotra",
    email: "sid.malhotra@luxurydev.com",
    phone: "+91 98765 43210",
    goal: "Fat Loss & Ab Definition",
    experience: "Intermediate",
    budget: "12-Week Transformation ($499)",
    status: "QUALIFIED",
    createdAt: "2026-07-29T14:32:00Z"
  },
  {
    id: "LEAD-992",
    name: "Claire Dupont",
    email: "claire.dupont@pariscapital.fr",
    phone: "+33 6 12 34 56 78",
    goal: "Executive Recomposition",
    experience: "Advanced",
    budget: "VIP Coaching ($999)",
    status: "NEW",
    createdAt: "2026-07-30T09:15:00Z"
  }
];

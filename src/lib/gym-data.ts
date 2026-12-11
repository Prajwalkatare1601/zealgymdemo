export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface GymStat {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  sublabel: string;
  formatComma?: boolean;
}

export interface TrainingProgram {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryFrame {
  id: string;
  index: string;
  label: string;
  zone: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface TrainerDemo {
  id: string;
  name: string;
  role: string;
  specialisation: string;
  credentialsPlaceholder: string;
  image: string;
  imageAlt: string;
  isDemo: true;
}

export interface MembershipPlan {
  id: string;
  tier: string;
  duration: string;
  price: string;
  originalPrice?: string;
  offerBadge?: string;
  billingNote: string;
  benefits: string[];
  featured?: boolean;
}

export interface PersonalTrainingTier {
  id: string;
  frequency: string;
  price: string;
}

export const BUSINESS_INFO = {
  name: "GUHA FITNESS",
  city: "BENGALURU",
  tagline: "Your Goal. Our Guidance. Your Transformation.",
  quote:
    "Don’t just join a gym. Join a place where you train, transform and become stronger.",
  addressLines: [
    "#58/59, VISL Layout, Talaghattapura,",
    "Kanakapura Main Road,",
    "Bengaluru, Karnataka 560109, India.",
  ],
  fullAddress:
    "#58/59, VISL Layout, Talaghattapura, Kanakapura Main Road, Bengaluru, Karnataka 560109",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=58+59+VISL+Layout+Talaghattapura+Kanakapura+Main+Road+Bengaluru+Karnataka+560109",
  phoneDisplay: "+91 77605 33112",
  phoneHref: "tel:+917760533112",
  whatsappUrl:
    "https://wa.me/917760533112?text=Hi%20GUHA%20FITNESS%2C%20I%20would%20like%20to%20enquire%20about%20memberships%20and%20visiting%20your%20Talaghattapura%20gym.",
  instagramHandle: "@Guhafitness_Thalagattapura",
  instagramUrl: "https://www.instagram.com/guhafitness_thalagattapura/",
  timings: {
    weekdays: "Mon – Sat: 5:30 AM – 10:00 PM",
    sunday: "Sunday: 7:00 AM – 11:00 AM",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "programs", label: "Programs", href: "#programs" },
  { id: "trainers", label: "Trainers", href: "#trainers" },
  { id: "memberships", label: "Memberships", href: "#memberships" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const GYM_STATS: GymStat[] = [
  {
    id: "area",
    targetNumber: 7700,
    suffix: "",
    label: "Sq. Ft. Warehouse Floor",
    sublabel: "Biggest on Kanakapura Main Road",
    formatComma: true,
  },
  {
    id: "transformations",
    targetNumber: 50,
    suffix: "+",
    label: "Goal Transformations",
    sublabel: "Achieved in just six months",
  },
  {
    id: "programs",
    targetNumber: 6,
    suffix: "",
    label: "Specialized Programs",
    sublabel: "Hyrox, CrossFit, Strength & more",
  },
  {
    id: "equipment",
    targetNumber: 100,
    suffix: "%",
    label: "Imported Equipment",
    sublabel: "Dedicated gear for every muscle group",
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "strength-conditioning",
    index: "01",
    title: "Strength & Conditioning",
    tagline: "Raw Force & Imported Precision",
    description:
      "Structured compound lifting on dedicated imported equipment for every major muscle group, engineered for measurable strength and progression.",
    focusAreas: [
      "Imported Strength Machines",
      "Progressive Overload",
      "Technique & Force",
    ],
    image: "/images/program-strength.webp",
    imageAlt:
      "Athlete preparing to lift a chalked Olympic barbell in dramatic gym lighting",
  },
  {
    id: "hyrox-crossfit",
    index: "02",
    title: "Hyrox & CrossFit",
    tagline: "Engine, Grit & Race Readiness",
    description:
      "High-output Hyrox and CrossFit training across our 7,700 sq. ft. warehouse floor — combining functional sleds, ergs, and relentless conditioning.",
    focusAreas: ["Hyrox Conditioning", "CrossFit WODs", "Endurance Capacity"],
    image: "/images/program-weightloss.webp",
    imageAlt:
      "Athlete sprint conditioning on curved treadmill inside dark athletic studio",
  },
  {
    id: "muscle-building",
    index: "03",
    title: "Muscle Building",
    tagline: "Structured Hypertrophy Architecture",
    description:
      "Precision mechanical-tension programming utilizing dedicated imported biomechanics and free weights for balanced physique development.",
    focusAreas: ["Hypertrophy Splits", "Every Major Muscle Group", "Volume & Symmetry"],
    image: "/images/program-muscle.webp",
    imageAlt:
      "Focused dumbbell hypertrophy curl under crisp overhead architectural lighting",
  },
  {
    id: "personal-transformation",
    index: "04",
    title: "Personal & Transformation",
    tagline: "Customized Workout & Diet Plans",
    description:
      "1-on-1 coaching and 3-month Transformation programs with tailored workout splits, nutrition plans, and consistent progress tracking.",
    focusAreas: [
      "Custom Workout & Diet",
      "Faster Focused Results",
      "1-on-1 Accountability",
    ],
    image: "/images/program-personal.webp",
    imageAlt:
      "Athlete hand with black wrist wraps gripping steel training rig",
  },
  {
    id: "hiit-functional",
    index: "05",
    title: "HIIT & Functional Training",
    tagline: "Fat Loss & Athletic Movement",
    description:
      "High-intensity interval and multi-planar functional circuits built to torch body fat, elevate stamina, and build resilient daily movement.",
    focusAreas: ["HIIT Fat Loss", "Metabolic Circuits", "Core & Agility"],
    image: "/images/program-functional.webp",
    imageAlt:
      "Athlete performing functional bent-over dumbbell training in dark studio",
  },
  {
    id: "general-fitness",
    index: "06",
    title: "General Fitness",
    tagline: "Community, Health & Longevity",
    description:
      "Train alongside a driven Bengaluru community working toward real results — balancing strength, cardiovascular fitness, and quality of life.",
    focusAreas: [
      "Measurable Progress",
      "Supportive Community",
      "Sustainable Habits",
    ],
    image: "/images/program-general.webp",
    imageAlt:
      "Athlete performing overhead barbell press in modern training studio",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "interior",
    index: "01",
    label: "7,700 Sq. Ft. Warehouse",
    zone: "Biggest Gym on Kanakapura Main Road",
    caption:
      "Placeholder photography — replace with actual GUHA FITNESS Talaghattapura warehouse floor shots.",
    image: "/images/gallery-interior.webp",
    imageAlt:
      "Spacious dark concrete and steel gym interior with training rigs",
  },
  {
    id: "strength",
    index: "02",
    label: "Imported Equipment",
    zone: "Dedicated Muscle-Group Machines & Iron",
    caption:
      "Placeholder photography — imported strength machines, calibrated racks, and dumbbells.",
    image: "/images/gallery-strength.webp",
    imageAlt:
      "Row of matte black dumbbells and precision iron in moody lighting",
  },
  {
    id: "cardio",
    index: "03",
    label: "Hyrox & Cardio Zone",
    zone: "Endurance & Conditioning",
    caption:
      "Placeholder photography — dedicated space for Hyrox, HIIT, and cardiovascular conditioning.",
    image: "/images/gallery-cardio.webp",
    imageAlt:
      "Dark endurance zone featuring treadmills and conditioning equipment",
  },
  {
    id: "sessions",
    index: "04",
    label: "CrossFit & Strength Sessions",
    zone: "High-Energy Community Floor",
    caption:
      "Placeholder photography — dynamic strength, CrossFit, and group conditioning.",
    image: "/images/gallery-sessions.webp",
    imageAlt:
      "Athlete executing heavy barbell squat under dramatic spotlighting",
  },
  {
    id: "pt",
    index: "05",
    label: "Personal & Transformation Bay",
    zone: "1-on-1 Guided Coaching",
    caption:
      "Placeholder photography — focused personal training and transformation coaching.",
    image: "/images/gallery-pt.webp",
    imageAlt:
      "Dedicated barbell squat rack and personal coaching zone",
  },
];

export const DEMO_TRAINERS: TrainerDemo[] = [
  {
    id: "trainer-demo-1",
    name: "Coach Demo 01",
    role: "Demo Profile — Replace with Trainer Name",
    specialisation: "Strength, Barbell & Hyrox Conditioning (Demo)",
    credentialsPlaceholder: "Qualifications & Experience Placeholder",
    image: "/images/trainer-1.webp",
    imageAlt:
      "Demo portrait of a strength and conditioning coach in black athletic wear",
    isDemo: true,
  },
  {
    id: "trainer-demo-2",
    name: "Coach Demo 02",
    role: "Demo Profile — Replace with Trainer Name",
    specialisation: "CrossFit, HIIT & Functional Fat Loss (Demo)",
    credentialsPlaceholder: "Qualifications & Experience Placeholder",
    image: "/images/trainer-2.webp",
    imageAlt:
      "Demo portrait of a female functional fitness coach in dark studio lighting",
    isDemo: true,
  },
  {
    id: "trainer-demo-3",
    name: "Coach Demo 03",
    role: "Demo Profile — Replace with Trainer Name",
    specialisation: "Hypertrophy & 3-Month Transformation (Demo)",
    credentialsPlaceholder: "Qualifications & Experience Placeholder",
    image: "/images/trainer-3.webp",
    imageAlt:
      "Demo portrait of a bodybuilding and transformation coach in dark studio",
    isDemo: true,
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "monthly",
    tier: "Monthly",
    duration: "1 Month Access",
    price: "₹2,999/-",
    billingNote: "Flexible month-to-month membership",
    benefits: [
      "Full 7,700 sq. ft. warehouse floor access",
      "Imported equipment for every muscle group",
      "Expert trainer floor guidance",
      "No long-term lock-in commitment",
    ],
  },
  {
    id: "quarterly",
    tier: "Quarterly",
    duration: "3 Months Access",
    price: "₹6,999/-",
    billingNote: "90-day structured progression cycle",
    benefits: [
      "Full access to Strength, Hyrox & CrossFit zones",
      "Workout progression & technique check-ins",
      "Structured 12-week fitness roadmap",
      "Community motivation & progress tracking",
    ],
  },
  {
    id: "half-yearly",
    tier: "Half-Yearly",
    duration: "6 Months Access",
    price: "₹8,999/-",
    billingNote: "Sustained 6-month transformation plan",
    benefits: [
      "All Quarterly privileges included",
      "Progress tracking across strength & composition",
      "Structured program adjustments",
      "Full access across all daily timings",
    ],
  },
  {
    id: "annual",
    tier: "Annual",
    duration: "12 Months Access",
    originalPrice: "₹13,999/-",
    price: "₹10,999/-",
    offerBadge: "20% Off",
    billingNote:
      "20% discount for the first 100 members · Valid till Jan 15th, 2027",
    featured: true,
    benefits: [
      "Unrestricted year-round warehouse gym access",
      "All Strength, Hyrox, CrossFit & HIIT zones",
      "Ongoing technique & progress reviews",
      "Best value — save ₹3,000/- on launch offer",
    ],
  },
];

export const PERSONAL_TRAINING_TIERS: PersonalTrainingTier[] = [
  {
    id: "pt-3",
    frequency: "Weekly 3 Sessions",
    price: "Starts from ₹9,999/- / month",
  },
  {
    id: "pt-4",
    frequency: "Weekly 4 Sessions",
    price: "Starts from ₹11,999/- / month",
  },
  {
    id: "pt-5",
    frequency: "Weekly 5 Sessions",
    price: "Starts from ₹14,999/- / month",
  },
];

export const SPECIAL_PACKAGES = {
  transformation: {
    title: "Transformation Package",
    duration: "3 Months",
    price: "₹44,999/-",
    description:
      "Intensive 90-day body transformation with customized workout & diet plans, dedicated 1-on-1 coaching, and measurable weekly progress tracking.",
  },
  dayPass: {
    title: "Day Pass",
    duration: "Single Day Access",
    price: "₹449/-",
    description:
      "Experience Bengaluru’s biggest warehouse gym on Kanakapura Main Road — full access to our 7,700 sq. ft. floor and imported equipment.",
  },
} as const;

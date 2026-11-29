import type { Feature, Stat, PricingPlan, ContactInfo } from '../types'

export const CONTACT_INFO: ContactInfo = {
  companyName: 'Themmy Sunkings',
  address: '2 Adetunji Close, Anobi Nuah Street, Mowe',
  phones: ['08160443665', '09051579807'],
  email: 'info@themmysunkings.com',
}

export const HERO_STATS: Stat[] = [
  { value: 72, suffix: 'hrs', label: 'Runtime on Full Charge' },
  { value: 100, suffix: '%', label: 'Solar Powered' },
  { value: 50, suffix: 'W', label: 'Power Consumption' },
  { value: 5, suffix: 'yr', label: 'Warranty Period' },
]

export const FEATURES: Feature[] = [
  {
    icon: 'Sun',
    title: '100% Solar Powered',
    description:
      'Harnesses clean solar energy with high-efficiency monocrystalline panels. Zero electricity bills, zero grid dependency — just pure, sustainable cooling.',
  },
  {
    icon: 'Fan',
    title: 'Powerful Airflow',
    description:
      'Engineered with aerodynamic blades delivering up to 2,400 RPM. Three adjustable speed settings ensure optimal airflow for any room size.',
  },
  {
    icon: 'BatteryCharging',
    title: 'Long-Lasting Battery',
    description:
      'Built-in lithium-ion battery provides up to 72 hours of continuous operation on a single solar charge. Perfect for areas with unreliable power supply.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Weather Resistant',
    description:
      'IP65-rated weatherproof construction. Rain or shine, your Sunking Solar Fan keeps performing with durable, rust-resistant materials.',
  },
  {
    icon: 'Settings2',
    title: 'Smart Controls',
    description:
      'Intuitive digital display with remote control, timer settings, and auto-sleep mode. Adjust airflow and schedule operation from anywhere in the room.',
  },
  {
    icon: 'Leaf',
    title: 'Eco-Friendly',
    description:
      'Reduces carbon footprint by replacing grid-powered fans with renewable solar energy. Every unit saves approximately 280kg of CO2 annually.',
  },
]

export const DURABILITY_STATS: Stat[] = [
  { value: 50000, suffix: '+', label: 'Units Sold Nationwide' },
  { value: 10, suffix: 'yr', label: 'Expected Lifespan' },
  { value: 99, suffix: '%', label: 'Customer Satisfaction' },
  { value: 24, suffix: '/7', label: 'Customer Support' },
]

export const HOW_IT_WORKS: Feature[] = [
  {
    icon: 'Search',
    title: 'Browse & Select',
    description:
      'Explore our range of Sunking Solar Fan models. Compare features and choose the one that fits your needs and budget.',
  },
  {
    icon: 'CalendarCheck',
    title: 'Book Delivery',
    description:
      'Fill out the delivery booking form with your details and preferred delivery date. Our team confirms within 24 hours.',
  },
  {
    icon: 'Truck',
    title: 'Fast Delivery',
    description:
      'We deliver to your doorstep within Mowe and surrounding areas. Nationwide shipping available via trusted logistics partners.',
  },
  {
    icon: 'Wrench',
    title: 'Install & Enjoy',
    description:
      'Free installation guidance included. Set up your solar fan and enjoy cool, clean air powered entirely by the sun.',
  },
]

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Sunking Mini',
    price: '₦45,000',
    originalPrice: '₦60,000',
    description: 'Compact solar fan ideal for small rooms and personal spaces',
    image: '/mini.png',
    tagline: 'Cool Comfort, Anywhere!',
    features: [
      '12-inch blade diameter',
      'Up to 24 hours runtime',
      '2 speed settings',
      'USB charging port',
      '1-year warranty',
    ],
    popular: false,
  },
  {
    name: 'Sunking Pro',
    price: '₦85,000',
    originalPrice: '₦110,000',
    description: 'Our best-seller with powerful airflow and extended battery life',
    image: '/pro.png',
    tagline: 'Stay Cool for Longer!',
    features: [
      '16-inch blade diameter',
      'Up to 48 hours runtime',
      '3 speed settings + auto mode',
      'Remote control included',
      'Digital display & timer',
      '3-year warranty',
      'Free installation guide',
    ],
    popular: true,
  },
  {
    name: 'Sunking Max',
    price: '₦135,000',
    originalPrice: '₦170,000',
    description: 'Heavy-duty solar fan for large rooms and commercial spaces',
    image: '/max.png',
    tagline: 'Maximum Cooling When You Need It!',
    features: [
      '20-inch blade diameter',
      'Up to 72 hours runtime',
      '5 speed settings + auto mode',
      'Remote control + wall panel',
      'Dual charging (solar + AC)',
      '5-year warranty',
      'Free installation guide',
      'Priority delivery',
    ],
    popular: false,
  },
]

export const TESTIMONIALS: { name: string; location: string; text: string; rating: number }[] = [
  {
    name: 'Adebayo Okonkwo',
    location: 'Mowe, Ogun State',
    text: 'The Sunking Solar Fan has been a game changer for my family. No more worrying about NEPA bills or power outages. The battery lasts all night and delivery was fast.',
    rating: 5,
  },
  {
    name: 'Funmi Adeyemi',
    location: 'Lagos',
    text: 'I bought the Sunking Pro for my shop and it keeps the whole space cool even during the hottest afternoons. The solar charging is incredibly efficient. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Chinedu Eze',
    location: 'Ibadan',
    text: 'Excellent product and excellent service. Themmy Sunkings delivered within two days and the installation guide made setup easy. My electricity bill has dropped significantly.',
    rating: 5,
  },
]

export const FAQS: { question: string; answer: string }[] = [
  {
    question: 'How does the solar fan work?',
    answer:
      'The Sunking Solar Fan uses high-efficiency solar panels to convert sunlight into electricity, which charges the built-in lithium-ion battery. The stored energy powers the fan motor, providing cooling even at night or during cloudy weather.',
  },
  {
    question: 'How long does the battery last on a full charge?',
    answer:
      'Depending on the model and speed setting, the battery lasts between 24 to 72 hours on a full solar charge. The Sunking Pro runs up to 48 hours, while the Sunking Max lasts up to 72 hours.',
  },
  {
    question: 'Can it work during the rainy season?',
    answer:
      'Yes. The solar panels still capture energy during overcast conditions, and the built-in battery stores enough power for extended periods. The Sunking Max also supports AC charging as a backup option.',
  },
  {
    question: 'Do you offer installation services?',
    answer:
      'We provide free installation guidance with every purchase. For customers within Mowe and nearby areas, we can arrange on-site installation at no extra cost. Just mention it when booking your delivery.',
  },
  {
    question: 'What areas do you deliver to?',
    answer:
      'We offer direct delivery within Mowe and surrounding areas in Ogun State. Nationwide shipping is available across Nigeria through our trusted logistics partners. Delivery fees vary by location.',
  },
  {
    question: 'What is the warranty coverage?',
    answer:
      'All Sunking Solar Fans come with a manufacturer warranty ranging from 1 to 5 years depending on the model. The warranty covers manufacturing defects in the motor, battery, and solar panels.',
  },
]

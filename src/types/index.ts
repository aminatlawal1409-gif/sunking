export interface Feature {
  icon: string
  title: string
  description: string
}

export interface Stat {
  value: number
  suffix: string
  label: string
}

export interface PricingPlan {
  name: string
  price: string
  originalPrice?: string
  description: string
  features: string[]
  popular: boolean
  /** Path to the product image in /public (e.g. '/mini.png') */
  image: string
  /** Short tagline shown on the card bottom */
  tagline: string
}

export interface ContactInfo {
  companyName: string
  address: string
  phones: string[]
  email: string
}

export interface BookingFormData {
  fullName: string
  phone: string
  email: string
  address: string
  quantity: number
  productModel: string
  deliveryDate: string
  notes: string
}

export interface ContactFormData {
  fullName: string
  email: string
  phone: string
  subject: string
  message: string
}

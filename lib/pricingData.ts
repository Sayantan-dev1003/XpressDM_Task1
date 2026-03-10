export type BillingPeriod = 'monthly' | 'quarterly' | 'annually'

export type Feature = {
  label: string
  enabled: boolean
  comingSoon?: boolean
}

export type Plan = {
  id: string
  name: string
  tagline: string
  price: Record<BillingPeriod, number | string>
  priceLabel?: string
  buttonLabel: string
  buttonStyle: 'gradient' | 'dark'
  popular?: boolean
  features: Feature[]
}

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Good for exploring automation.',
    price: { monthly: 0, quarterly: 0, annually: 0 },
    buttonLabel: 'Get Started',
    buttonStyle: 'dark',
    features: [
      { label: 'Unlimited Automations', enabled: true },
      { label: '1000 DM', enabled: true },
      { label: '1000 Contact', enabled: true },
      { label: 'Ask to follow', enabled: false },
      { label: 'Lead Generation', enabled: false },
      { label: 'Smart Follow-ups', enabled: false, comingSoon: true },
      { label: 'AI Reply', enabled: false, comingSoon: true },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Best for growing outreach and engagement.',
    price: { monthly: 499, quarterly: 449, annually: 399 },
    priceLabel: '/ month per account',
    buttonLabel: 'Go Pro',
    buttonStyle: 'gradient',
    popular: true,
    features: [
      { label: 'Unlimited Automation', enabled: true },
      { label: 'Unlimited DMs', enabled: true },
      { label: 'Unlimited Contact', enabled: true },
      { label: 'Ask to follow', enabled: true },
      { label: 'Lead Generation', enabled: true },
      { label: 'Smart Follow-ups', enabled: true, comingSoon: true },
      { label: 'AI Reply', enabled: true, comingSoon: true },
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'For teams and multi-account management.',
    price: { monthly: 'Contact Us', quarterly: 'Contact Us', annually: 'Contact Us' },
    buttonLabel: 'Talk to Us',
    buttonStyle: 'dark',
    features: [
      { label: 'Add multiple Accounts', enabled: true },
      { label: 'Custom Solutions', enabled: true },
      { label: 'Early Access New Features', enabled: true },
      { label: 'Priority Support', enabled: true },
    ],
  },
]

export type ComparisonRow = {
  feature: string
  free: string | boolean
  pro: string | boolean
}

export const comparisonRows: ComparisonRow[] = [
  { feature: 'Pricing', free: '0', pro: '₹399 (Changes based on plan duration)' },
  { feature: 'Automations', free: 'Unlimited', pro: 'Unlimited' },
  { feature: 'DM Sent Limit', free: '1000', pro: 'Unlimited' },
  { feature: 'Contacts Limit', free: '1000', pro: 'Unlimited' },
  { feature: 'Ask to Follow', free: false, pro: true },
  { feature: 'Lead Generation', free: false, pro: true },
  { feature: 'Collect Email', free: false, pro: true },
  { feature: 'Rerun', free: false, pro: true },
  { feature: 'Support', free: 'Email', pro: 'Priority' },
]
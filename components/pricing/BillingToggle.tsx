'use client'

import { BillingPeriod } from '@/lib/pricingData'

interface BillingToggleProps {
  selected: BillingPeriod
  onChange: (period: BillingPeriod) => void
}

const options: { label: string; value: BillingPeriod }[] = [
  { label: 'Monthly', value: 'monthly' },
  { label: 'Quarterly', value: 'quarterly' },
  { label: 'Annually', value: 'annually' },
]

export default function BillingToggle({ selected, onChange }: BillingToggleProps) {
  return (
    <div className="hidden md:flex justify-center mb-18 mt-4">
      <div
        className="inline-flex gap-2 items-center p-1.5 rounded-full"
        style={{
          background: 'rgba(255,255,255,0.07)',
        }}
      >
        {options.map((option) => {
          const isSelected = selected === option.value
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className="relative px-6 py-3 rounded-full text-base font-medium transition-all duration-300"
              style={{
                fontFamily: 'Nacelle, sans-serif',
                color: isSelected ? '#ffffff' : 'rgba(255,255,255,0.5)',
                background: isSelected
                  ? 'linear-gradient(135deg, #FF5F2D 0%, #E8358A 50%, #BF35FF 100%)'
                  : 'transparent',
                boxShadow: isSelected ? '0 2px 12px rgba(232, 53, 138, 0.4)' : 'none',
              }}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
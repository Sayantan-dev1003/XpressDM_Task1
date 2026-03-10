import React from 'react'
import { plans, BillingPeriod, Plan } from '@/lib/pricingData'
import PricingCard from './PricingCard'

interface PricingCardsProps {
  billingPeriod: BillingPeriod
  selectedPlan: string
  onSelectPlan: (planId: string) => void
}

export default function PricingCards({ billingPeriod, selectedPlan, onSelectPlan }: PricingCardsProps) {
  return (
    <section className="w-full max-w-6xl mx-auto px-4 mb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {plans.map((plan: Plan) => (
          <PricingCard 
            key={plan.id} 
            plan={plan} 
            billingPeriod={billingPeriod} 
            isSelected={plan.id === selectedPlan}
            onSelect={() => onSelectPlan(plan.id)}
          />
        ))}
      </div>
    </section>
  )
}
'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar/Navbar'
import PricingHero from '@/components/pricing/PricingHero'
import BillingToggle from '@/components/pricing/BillingToggle'
import PricingCards from '@/components/pricing/PricingCards'
import FeatureComparison from '@/components/pricing/FeatureComparison'
import { BillingPeriod } from '@/lib/pricingData'

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>('monthly')
  const [selectedPlan, setSelectedPlan] = useState<string>('pro')

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: '#060B13',
      }}
    >
      {/* 1 big vertical elliptical overlay */}
      <div
        className="absolute inset-0 pointer-events-none flex justify-center overflow-hidden"
        style={{ zIndex: 0 }}
      >
        <div
          className="w-[70vw] max-w-[1000px]"
          style={{
            height: '100%',
            background: 'linear-gradient(to bottom, rgba(255, 95, 45, 0.2) 0%, rgba(255, 95, 45, 0.1) 100%)',
            filter: 'blur(150px)',
            borderRadius: '50%',
          }}
        />
      </div>
      {/* Subtle noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          zIndex: 0,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <PricingHero />
          <BillingToggle selected={billingPeriod} onChange={setBillingPeriod} />
          <PricingCards 
            billingPeriod={billingPeriod} 
            selectedPlan={selectedPlan}
            onSelectPlan={setSelectedPlan}
          />
          <FeatureComparison selectedPlan={selectedPlan} />
        </main>
      </div>
    </div>
  )
}
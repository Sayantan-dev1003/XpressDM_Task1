import React from 'react'
import { Plan, BillingPeriod } from '@/lib/pricingData'
import FeatureList from './FeatureList'

interface PricingCardProps {
  plan: Plan
  billingPeriod: BillingPeriod
  isSelected: boolean
  onSelect: () => void
}

export default function PricingCard({ plan, billingPeriod, isSelected, onSelect }: PricingCardProps) {
  const price = plan.price[billingPeriod]

  return (
    <div
      onClick={onSelect}
      className="relative flex flex-col rounded-2xl p-6 md:p-8 h-full cursor-pointer transition-all duration-300"
      style={{
        background: isSelected
          ? 'linear-gradient(145deg, rgba(255, 95, 45, 0.25) 0%, rgba(255, 95, 45, 0) 100%)'
          : 'linear-gradient(145deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)',
        border: isSelected
          ? '2px solid rgba(255, 95, 45, 0.4)'
          : '1.5px solid rgba(255, 255, 255, 0.1)',
        boxShadow: isSelected
          ? '0 0 40px rgba(255, 95, 45, 0.1), inset 1px 1px 20px rgba(255, 255, 255, 0.02)'
          : 'none',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        zIndex: isSelected ? 10 : 1,
      }}
    >
      {/* Popular Badge Inline Row */}
      <div className="flex items-start justify-between md:mb-4">
        <h3
          className="text-[36px] font-medium"
          style={{ fontFamily: 'Nacelle, sans-serif', color: '#ffffff', letterSpacing: '-0.02em', lineHeight: '1.2' }}
        >
          {plan.name}
        </h3>

        {plan.popular && (
          <div
            className="px-[12px] py-[6px] rounded-full text-white tracking-wide mt-2"
            style={{
              background: 'linear-gradient(90deg, #FF5F2D 0%, #BF35FF 100%)',
              fontSize: '11px',
              fontWeight: '600',
            }}
          >
            Most Popular
          </div>
        )}
      </div>

      {/* Tagline */}
      <p
        className="text-[15px] md:min-h-[45px]"
        style={{ fontFamily: 'Nacelle, sans-serif', color: 'rgba(255, 255, 255, 0.6)' }}
      >
        {plan.tagline}
      </p>

      {/* Price */}
      <div className="flex items-end gap-2 mb-4 md:mb-14 min-h-[48px] ">
        {typeof price === 'number' ? (
          <>
            <span
              className="font-light tracking-tight"
              style={{
                fontFamily: 'Nacelle, sans-serif',
                fontSize: '40px',
                lineHeight: '1',
                fontWeight: '600',
                color: '#ffffff',
              }}
            >
              ₹{price}
            </span>
            {price > 0 && plan.priceLabel && (
              <span
                className="text-base font-semibold leading-tight"
                style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Nacelle, sans-serif' }}
              >
                {plan.priceLabel.split(' per account')[0]}
                <br />
                per account
              </span>
            )}
          </>
        ) : price !== 'Contact Us' && price !== '' ? (
          <span
            className="font-light tracking-tight"
            style={{
              fontFamily: 'Nacelle, sans-serif',
              fontSize: 'clamp(20px, 3vw, 28px)',
              lineHeight: '1',
              color: '#ffffff',
            }}
          >
            {price}
          </span>
        ) : null}
      </div>

      {/* CTA Button */}
      <button
        className="w-[110px] md:w-full py-3.5 rounded-full text-[13px] md:text-[15px] font-semibold mb-6 md:mb-8 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
        style={{
          fontFamily: 'Nacelle, sans-serif',
          ...(plan.buttonStyle === 'gradient'
            ? {
              background: 'linear-gradient(90deg, #FF5F2D 0%, #E8358A 50%, #BF35FF 100%)',
              color: '#ffffff',
              boxShadow: '0 4px 20px rgba(232, 53, 138, 0.35)',
            }
            : {
              background: 'rgba(255, 255, 255, 0.1)',
              color: 'rgba(255, 255, 255, 0.9)',
              border: '1px solid transparent',
            }),
        }}
      >
        {plan.buttonLabel}
      </button>

      {/* Divider */}
      <div
        className="w-full mb-6 md:mb-8"
        style={{ height: '1px', background: '#E1E1E1', opacity: 0.15 }}
      />

      {/* Features */}
      <FeatureList features={plan.features} />
    </div>
  )
}
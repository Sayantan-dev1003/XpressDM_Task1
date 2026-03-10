import React from 'react'
import { Feature } from '@/lib/pricingData'

interface FeatureListProps {
  features: Feature[]
}

function GradientCheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="9" fill="#FF5F2D" />
      <path d="M5.5 9L7.5 11L12.5 6.5" stroke="#0E0017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function UnavailableIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="9" fill="#757575" />
      <path d="M5.5 9L7.5 11L12.5 6.5" stroke="#0E0017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function FeatureList({ features }: FeatureListProps) {
  return (
    <div className="space-y-4">
      <p
        className="font-medium mb-6 text-[24px] pl-3"
        style={{ fontFamily: 'Nacelle, sans-serif', color: '#ffffff' }}
      >
        Features :
      </p>
      {features.map((feature, i) => (
        <div key={i} className="flex items-center gap-3">
          {feature.enabled ? <GradientCheckIcon /> : <UnavailableIcon />}
          <span
            className="text-sm"
            style={{
              fontFamily: 'Nacelle, sans-serif',
              color: feature.enabled ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.3)',
            }}
          >
            {feature.label}
            {feature.comingSoon && (
              <span
                style={{
                  color: feature.enabled ? '#E1E1E1' : 'rgba(255, 255, 255, 0.3)',
                  fontSize: '13px',
                }}
              >
                {' '}
                - Coming Soon
              </span>
            )}
          </span>
        </div>
      ))}
    </div>
  )
}
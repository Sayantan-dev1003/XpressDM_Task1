import React from 'react'
import { comparisonRows } from '@/lib/pricingData'

function CheckMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M1 7L5 11L13 2" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CrossMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M2 2L12 12M12 2L2 12" stroke="rgba(255, 255, 255, 0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

interface FeatureComparisonProps {
  selectedPlan?: string
}

export default function FeatureComparison({ selectedPlan = 'pro' }: FeatureComparisonProps) {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 pb-24 pt-28">
      {/* Section label */}
      <div className="flex justify-center mb-16">
        <div
          className="inline-flex items-center justify-center gap-3 px-8 py-3.5 md:px-10 md:py-4 rounded-full tracking-wide"
          style={{
            background: '#ffffff',
            boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
          }}
        >
          <span
            className="text-[28px] md:text-[32px] leading-none inline-block pb-1"
            style={{
              background: 'linear-gradient(180deg, #FF5F2D 0%, #FF5F2D 55%, #BF35FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ★
          </span>
          <span
            className="inline-block text-[18px] md:text-[22px] font-medium"
            style={{
              background: 'linear-gradient(180deg, #FF5F2D 0%, #FF5F2D 55%, #BF35FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Feature Comparison
          </span>
        </div>
      </div>

      {/* Table */}
      <div
        className="w-full rounded-2xl overflow-hidden relative"
        style={{ border: '1px solid rgba(255, 255, 255, 0.1)' }}
      >
        {/* Active Column Highlight Overlay */}
        {(selectedPlan === 'free' || selectedPlan === 'pro') && (
          <div
            className={`absolute top-0 h-full w-[33.3333%] pointer-events-none transition-all duration-500 ease-in-out ${
              selectedPlan === 'free' ? 'left-[33.3333%]' : 'left-[66.6666%] rounded-r-2xl'
            }`}
            style={{
              background: 'linear-gradient(180deg, rgba(255, 95, 45, 0.05) 0%, rgba(191, 53, 255, 0.02) 100%)',
              zIndex: 10,
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                padding: '1px',
                background: 'linear-gradient(180deg, #FF5F2D 0%, #BF35FF 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                ...(selectedPlan === 'pro'
                  ? { borderTopRightRadius: '16px', borderBottomRightRadius: '16px' }
                  : { borderTopRightRadius: '0px', borderBottomRightRadius: '0px' }),
              }}
            />
          </div>
        )}

        {/* Header */}
        <div
          className="grid grid-cols-3"
          style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}
        >
          <div
            className="px-6 py-6 text-[16px] flex items-center"
            style={{ fontFamily: 'Nacelle, sans-serif', color: 'rgba(255, 255, 255, 0.95)' }}
          >
            Compare our plans
          </div>
          <div
            className={`px-6 py-6 text-[16px] text-center flex items-center justify-center relative z-20 ${selectedPlan === 'free' ? 'font-semibold' : ''}`}
            style={{
              fontFamily: 'Nacelle, sans-serif',
              color: selectedPlan === 'free' ? 'transparent' : 'rgba(255, 255, 255, 0.95)',
              backgroundColor: 'transparent',
            }}
          >
            {selectedPlan === 'free' ? (
              <span
                style={{
                  background: 'linear-gradient(90deg, #FF5F2D 0%, #BF35FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Free
              </span>
            ) : (
              'Free'
            )}
          </div>
          <div
            className={`px-6 py-6 text-[16px] text-center flex items-center justify-center rounded-tr-2xl relative z-20 ${selectedPlan === 'pro' ? 'font-semibold' : ''}`}
            style={{
              fontFamily: 'Nacelle, sans-serif',
              color: selectedPlan === 'pro' ? 'transparent' : 'rgba(255, 255, 255, 0.95)',
              backgroundColor: 'transparent',
            }}
          >
            {selectedPlan === 'pro' ? (
              <span
                style={{
                  background: 'linear-gradient(90deg, #FF5F2D 0%, #BF35FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Pro
              </span>
            ) : (
              'Pro'
            )}
          </div>
        </div>

        {/* Rows */}
        {comparisonRows.map((row, i) => (
          <div
            key={row.feature}
            className="grid grid-cols-3"
            style={{
              borderBottom: i < comparisonRows.length - 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
              minHeight: '70px',
            }}
          >
            {/* Feature name */}
            <div
              className="px-6 py-4 text-[15px] flex items-center"
              style={{ fontFamily: 'Nacelle, sans-serif', color: 'rgba(255, 255, 255, 0.75)' }}
            >
              {row.feature}
            </div>

            {/* Free column */}
            <div
              className="px-6 py-4 text-[15px] text-center flex items-center justify-center"
              style={{
                fontFamily: 'Nacelle, sans-serif',
                color: 'rgba(255, 255, 255, 0.85)',
              }}
            >
              {typeof row.free === 'boolean' ? (
                row.free ? <CheckMark /> : <CrossMark />
              ) : (
                row.free
              )}
            </div>

            {/* Pro column */}
            <div
              className="px-4 text-center flex flex-col items-center justify-center relative z-20"
              style={{
                fontFamily: 'Nacelle, sans-serif',
                color: 'rgba(255, 255, 255, 0.9)',
                backgroundColor: 'transparent',
              }}
            >
              {typeof row.pro === 'boolean' ? (
                row.pro ? <CheckMark /> : <CrossMark />
              ) : (
                <span className="text-[12px] md:text-[14px] leading-tight md:leading-relaxed text-center w-full max-w-[150px] px-1 break-words">
                  {row.pro}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
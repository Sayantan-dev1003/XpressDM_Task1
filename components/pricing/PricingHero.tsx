import React from 'react'

export default function PricingHero() {
  return (
    <section className="relative pt-40 pb-16 flex flex-col items-center text-center px-4">
      {/* Small pricing badge */}
      <div
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full mb-6 font-semibold tracking-wide"
        style={{
          background: '#ffffff',
          fontSize: '14px',
          boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
        }}
      >
        <span
          className="text-[24px] leading-none inline-block"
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
          className="inline-block"
          style={{
            background: 'linear-gradient(180deg, #FF5F2D 0%, #FF5F2D 55%, #BF35FF 100%)',
            WebkitBackgroundClip: 'text',
            fontWeight: 'semibold',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Pricing
        </span>
      </div>

      {/* Main heading */}
      <h1
        className="font-medium mb-5"
        style={{
          fontFamily: 'Nacelle, sans-serif',
          fontSize: '56px',
          lineHeight: '1.2',
          letterSpacing: '-0.02em',
          color: '#ffffff',
        }}
      >
        Simple and
        <br />
        transparent{' '}
        <span
          className="font-medium text-transparent bg-clip-text"
          style={{
            backgroundImage: 'linear-gradient(90deg, #FF5F2D 0%, #E8358A 50%, #BF35FF 100%)',
          }}
        >
          pricing.
        </span>
      </h1>

      {/* Subtitle */}
      <p
        className="text-center leading-[1.6]"
        style={{
          fontFamily: 'Nacelle, sans-serif',
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: '15px',
        }}
      >
        Simple plans, upfront costs, &amp; zero surprises.
        <br />
        Pricing made easy &amp; completely transparent.
      </p>
    </section>
  )
}
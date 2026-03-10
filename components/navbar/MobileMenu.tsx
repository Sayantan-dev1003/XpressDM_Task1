'use client'

import { X } from 'lucide-react'
import Link from 'next/link'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Use Cases', href: '#use-cases' },
]

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-2 pt-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="relative w-full h-auto pb-40 rounded-[24px] overflow-hidden flex flex-col"
        style={{
          background: '#ffffff',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/lightLogo.png" alt="XpressDM" className="h-7 object-contain object-left" />
          </div>

          {/* Close */}
          <button
            onClick={onClose}
            className="text-black hover:bg-gray-100 rounded-full transition-colors flex items-center justify-center"
          >
            <X size={26} strokeWidth={2} />
          </button>
        </div>

        {/* CTA Row */}
        <div className="flex flex-col items-center pt-8 pb-10 gap-3">
          <Link
            href="#trial"
            onClick={onClose}
            className="inline-block px-4 py-2 rounded-[10px] text-white text-[15px] font-semibold"
            style={{
              background: 'linear-gradient(90deg, #FF5F2D 0%, #BF35FF 100%)',
              fontFamily: 'Nacelle, sans-serif'
            }}
          >
            Start Free Trial
          </Link>
          <Link
            href="#signin"
            onClick={onClose}
            className="text-[16px] text-[#111] pt-1"
            style={{ fontFamily: 'Nacelle, sans-serif' }}
          >
            Sign in
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="px-5 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="flex items-center justify-between px-5 py-[18px] rounded-[12px] text-[#111] text-[15px] transition-colors"
              style={{ fontFamily: 'Nacelle, sans-serif', backgroundColor: '#FFF9F8' }}
            >
              <span>{link.label}</span>
              <span className="text-[#111] text-lg font-light leading-none">›</span>
            </Link>
          ))}
        </nav>

      </div>
    </div>
  )
}
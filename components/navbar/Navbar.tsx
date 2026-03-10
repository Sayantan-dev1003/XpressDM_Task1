'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu } from 'lucide-react'
import MobileMenu from './MobileMenu'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Login / Signup', href: '#login' },
]

// XpressDM Logo
function XpressDMLogo({ isScrolled }: { isScrolled?: boolean }) {
  return (
    <Link href="/" className="flex items-center shrink-0 w-[150px]">
      <Image
        src={isScrolled ? "/lightLogo.png" : "/logo.png"}
        alt="XpressDM"
        width={150}
        height={45}
        className="h-10 w-full object-contain object-left"
        priority
      />
    </Link>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 xl:px-24 py-3.5 transition-all duration-300 ${isScrolled
          ? 'shadow-lg backdrop-blur-md border-b border-black/5'
          : 'bg-transparent'
          }`}
        style={{
          background: isScrolled ? 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.4) 100%)' : 'transparent',
          backgroundColor: isScrolled ? 'rgba(255,255,255,0.5)' : 'transparent',
        }}
      >
        {/* Logo */}
        <XpressDMLogo isScrolled={isScrolled} />

        {/* Desktop Nav - Pill style */}
        <nav
          className="hidden lg:flex items-center justify-between p-2 rounded-full transition-all duration-300"
          style={{
            background: isScrolled ? 'rgba(0, 0, 0, 0.03)' : 'rgba(255, 255, 255, 0.05)',
            border: isScrolled ? '1.5px solid #E1E1E1' : '1.5px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center justify-center rounded-full text-[18px] font-medium transition-all duration-200 px-6 py-1.5"
              style={{
                fontFamily: 'Nacelle, sans-serif',
                color: isActive(link.href) ? '#ffffff' : (isScrolled ? '#060B13' : 'rgba(255, 255, 255, 0.65)'),
                background: isActive(link.href)
                  ? (isScrolled ? 'linear-gradient(90deg, #FF5F2D 0%, #BF35FF 100%)' : 'rgba(255, 255, 255, 0.08)')
                  : 'transparent',
                border: isActive(link.href)
                  ? (isScrolled ? '1px solid transparent' : '2px solid rgba(255, 255, 255, 0.15)')
                  : '1px solid transparent',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center">
          <Link
            href="#trial"
            className="flex items-center justify-center rounded-full text-white text-[15px] font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg w-[140px] h-[44px]"
            style={{
              background: 'linear-gradient(90deg, #FF5F2D 0%, #E8358A 50%, #BF35FF 100%)',
              fontFamily: 'Nacelle, sans-serif',
            }}
          >
            Start Free Trial
          </Link>
        </div>

        {/* Mobile: CTA + Hamburger */}
        <div className="flex lg:hidden items-center gap-4">
          <Link
            href="#trial"
            className="px-3 py-2 rounded-[10px] text-white text-[14px] font-semibold"
            style={{
              background: 'linear-gradient(90deg, #FF5F2D 0%, #BF35FF 100%)',
              fontFamily: 'Nacelle, sans-serif',
            }}
          >
            Start Free Trial
          </Link>
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center justify-center -mr-2 p-2"
            aria-label="Open menu"
          >
            <img src={isScrolled ? "/DarkHamburger.png" : "/Hamburger.png"} alt="Menu" width={30} height={30} className="object-contain" />
          </button>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
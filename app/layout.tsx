import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const nacelle = localFont({
  src: [
    { path: '../public/fonts/nacelle/Nacelle-Thin.otf', weight: '100', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-ThinItalic.otf', weight: '100', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-UltraLight.otf', weight: '200', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-UltraLightItalic.otf', weight: '200', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-Light.otf', weight: '300', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-LightItalic.otf', weight: '300', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-Regular.otf', weight: '400', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-Italic.otf', weight: '400', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-SemiBold.otf', weight: '600', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-SemiBoldItalic.otf', weight: '600', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-Bold.otf', weight: '700', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-BoldItalic.otf', weight: '700', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-Heavy.otf', weight: '800', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-HeavyItalic.otf', weight: '800', style: 'italic' },
    { path: '../public/fonts/nacelle/Nacelle-Black.otf', weight: '900', style: 'normal' },
    { path: '../public/fonts/nacelle/Nacelle-BlackItalic.otf', weight: '900', style: 'italic' },
  ],
  variable: '--font-nacelle',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'XpressDM – Simple and Transparent Pricing',
  description: 'Simple plans, upfront costs, & zero surprises. Pricing made easy & completely transparent.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${nacelle.variable} font-nacelle font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
'use client'

import { Menu, X } from 'lucide-react'

interface HeaderProps {
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
}

export default function Header({ mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  return (
    <header className="bg-primary text-primary-foreground shadow-md sticky top-0 z-50">
      <div className="w-full max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">💎 Bijouterie Catalogue</h1>
            <p className="text-xs opacity-75">📍 Boutique Locale / Local Store</p>
          </div>

          <div className="hidden sm:block text-right text-sm">
            <p className="font-semibold">Scannez le QR</p>
            <p className="text-xs opacity-75">للدخول عبر الإنترنت</p>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 hover:bg-primary-foreground/10 rounded-lg"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mt-4 pt-4 border-t border-primary-foreground/20 space-y-2 sm:hidden">
            <p className="text-sm font-semibold">📱 Scanner le QR pour accéder</p>
            <p className="text-xs opacity-75">قم بمسح رمز الاستجابة السريعة للدخول</p>
            <p className="text-xs opacity-75">Wi-Fi: CATALOGUE-OR</p>
          </div>
        )}
      </div>
    </header>
  )
}

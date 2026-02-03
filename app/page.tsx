'use client'

import { useState } from 'react'
import { ShoppingBag, Menu, X } from 'lucide-react'
import ProductCard from '@/components/ProductCard'
import CategoryNav from '@/components/CategoryNav'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'or' | 'argent'>('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const products = [
    {
      id: 'or-1',
      name: 'Bague Élégante',
      nameEn: 'Elegant Ring',
      nameAr: 'خاتم أنيق',
      category: 'or',
      type: 'Bague / Ring',
      image: '/products/bague-or-1.jpg',
      poids: '4.5g',
      purete: '18K',
      prix: '150 TND',
    },
    {
      id: 'argent-1',
      name: 'Collier Raffiné',
      nameEn: 'Refined Necklace',
      nameAr: 'عقد مصقول',
      category: 'argent',
      type: 'Collier / Necklace',
      image: '/products/collier-argent-1.jpg',
      poids: '12g',
      purete: '925',
      prix: '95 TND',
    },
    {
      id: 'or-2',
      name: 'Bracelet Or',
      nameEn: 'Gold Bracelet',
      nameAr: 'سوار ذهبي',
      category: 'or',
      type: 'Bracelet / Bracelet',
      image: '/products/bracelet-or-1.jpg',
      poids: '8g',
      purete: '21K',
      prix: '225 TND',
    },
    {
      id: 'argent-2',
      name: 'Bracelet Argent',
      nameEn: 'Silver Bracelet',
      nameAr: 'سوار فضة',
      category: 'argent',
      type: 'Bracelet / Bracelet',
      image: '/products/bracelet-argent-1.jpg',
      poids: '15g',
      purete: '925',
      prix: '110 TND',
    },
    {
      id: 'or-3',
      name: 'Boucles Or Classiques',
      nameEn: 'Classic Gold Earrings',
      nameAr: 'أقراط ذهبية كلاسيكية',
      category: 'or',
      type: 'Boucles / Earrings',
      image: '/products/boucles-or-1.jpg',
      poids: '3.2g',
      purete: '18K',
      prix: '130 TND',
    },
    {
      id: 'argent-3',
      name: 'Boucles Argent Moderne',
      nameEn: 'Modern Silver Earrings',
      nameAr: 'أقراط فضة حديثة',
      category: 'argent',
      type: 'Boucles / Earrings',
      image: '/products/boucles-argent-1.jpg',
      poids: '5g',
      purete: '925',
      prix: '60 TND',
    },
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-6">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="text-center space-y-3">
            <h1 className="text-3xl font-bold text-foreground">
              Bienvenue / Welcome
            </h1>
            <p className="text-sm text-muted-foreground">
              أهلا وسهلا
            </p>
            <p className="text-base text-foreground">
              Consultez notre catalogue or et argent
            </p>
            <p className="text-sm text-muted-foreground">
              View our gold and silver collection
            </p>
          </div>

          {/* Category Navigation */}
          <CategoryNav selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Info Section */}
          <div className="bg-muted rounded-lg p-6 space-y-3">
            <h2 className="font-bold text-foreground">
              ℹ️ Information Prix / Price Info
            </h2>
            <ul className="text-sm text-foreground space-y-2">
              <li>✓ Prix basés sur le cours du jour / Based on today's rate</li>
              <li>✓ Négociation possible en boutique / Negotiation possible in store</li>
              <li>✓ Aucune transaction en ligne / No online transactions</li>
              <li>✓ Accès Wi-Fi sécurisé / Secure Wi-Fi access only</li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="flex gap-3 justify-center flex-wrap">
            <a
              href="/info"
              className="px-6 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm"
            >
              ℹ️ Plus d'Infos / More Info
            </a>
            <a
              href="/qr"
              className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm"
            >
              📱 QR Code
            </a>
            <a
              href="/admin"
              className="px-6 py-3 bg-foreground text-background rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm"
            >
              ⚙️ Admin
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

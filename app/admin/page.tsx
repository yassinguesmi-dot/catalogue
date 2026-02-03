'use client'

import React from "react"

import { useState } from 'react'
import { Lock } from 'lucide-react'

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState('')
  const [adminPassword] = useState('bijou2026') // À changer!

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === adminPassword) {
      setIsLoggedIn(true)
      setPassword('')
    } else {
      alert('Mot de passe incorrect')
      setPassword('')
    }
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-primary via-background to-muted flex items-center justify-center p-4">
        <div className="bg-card rounded-lg shadow-xl p-8 max-w-sm w-full">
          <div className="flex justify-center mb-6">
            <div className="bg-primary rounded-full p-4">
              <Lock className="text-primary-foreground" size={32} />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-center text-foreground mb-2">
            Admin Panel
          </h1>
          <p className="text-center text-muted-foreground text-sm mb-6">
            Gemälde Verwaltung / Manage Catalog
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Mot de Passe / Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Entrez le mot de passe"
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                autoFocus
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Se Connecter / Login
            </button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            Accès réservé aux gérants / Staff only
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-bold">⚙️ Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-primary-foreground text-primary rounded-lg font-semibold text-sm hover:opacity-90"
          >
            Déconnecter / Logout
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Instructions */}
          <div className="bg-muted rounded-lg p-6 space-y-3">
            <h2 className="text-lg font-bold text-foreground">📋 Instructions</h2>
            <ol className="space-y-2 text-sm text-foreground list-decimal list-inside">
              <li>Modifier les prix dans le fichier <code className="bg-background px-2 py-1 rounded font-mono">/app/page.tsx</code></li>
              <li>Rechercher le tableau <code className="bg-background px-2 py-1 rounded font-mono">const products = [</code></li>
              <li>Mettre à jour le champ <code className="bg-background px-2 py-1 rounded font-mono">prix:</code></li>
              <li>Redémarrer le serveur (Ctrl+C puis npm run dev)</li>
            </ol>
          </div>

          {/* Products Quick Reference */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-foreground">💎 Produits en Catalogue</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Or Products */}
              <div className="bg-card rounded-lg p-4 border-l-4 border-amber-300">
                <h3 className="font-bold text-foreground mb-3">🟡 Or / Gold</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span>Bague Élégante</span>
                    <span className="font-mono font-semibold">or-1</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Bracelet Or</span>
                    <span className="font-mono font-semibold">or-2</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Boucles Or</span>
                    <span className="font-mono font-semibold">or-3</span>
                  </li>
                </ul>
              </div>

              {/* Argent Products */}
              <div className="bg-card rounded-lg p-4 border-l-4 border-slate-300">
                <h3 className="font-bold text-foreground mb-3">⚪ Argent / Silver</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex justify-between">
                    <span>Collier Raffiné</span>
                    <span className="font-mono font-semibold">argent-1</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Bracelet Argent</span>
                    <span className="font-mono font-semibold">argent-2</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Boucles Argent</span>
                    <span className="font-mono font-semibold">argent-3</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Code Snippet */}
          <div className="bg-muted rounded-lg p-6 space-y-3">
            <h3 className="font-bold text-foreground">📝 Format Produit</h3>
            <pre className="bg-background rounded p-4 overflow-x-auto text-xs text-foreground border border-border">
{`{
  id: 'or-1',
  name: 'Bague Élégante',
  nameEn: 'Elegant Ring',
  nameAr: 'خاتم أنيق',
  category: 'or',
  type: 'Bague / Ring',
  image: '/products/bague-or-1.jpg',
  poids: '4.5g',
  purete: '18K',
  prix: '450 DH',  // ← MODIFIER ICI
}`}
            </pre>
          </div>

          {/* Daily Checklist */}
          <div className="bg-card rounded-lg p-6 space-y-4">
            <h3 className="font-bold text-foreground text-lg">✅ Checklist Quotidienne</h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5" />
                <span className="text-sm text-foreground">Vérifier les cours du jour (or/argent)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5" />
                <span className="text-sm text-foreground">Mettre à jour les prix dans le catalogue</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5" />
                <span className="text-sm text-foreground">Redémarrer le serveur si modification</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5" />
                <span className="text-sm text-foreground">Vérifier l'accès WiFi + QR code en boutique</span>
              </label>
            </div>
          </div>

          {/* Security Notice */}
          <div className="bg-destructive/10 rounded-lg p-4 border border-destructive/20">
            <p className="text-sm text-foreground font-semibold">🔒 Sécurité</p>
            <ul className="text-xs text-muted-foreground space-y-1 mt-2">
              <li>• Changer le mot de passe par défaut immédiatement</li>
              <li>• Ne jamais partager l'URL /admin</li>
              <li>• Accès WiFi protégé par mot de passe recommandé</li>
              <li>• Pas de données sensibles stockées</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}

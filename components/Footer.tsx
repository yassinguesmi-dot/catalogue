export default function Footer() {
  return (
    <footer className="bg-muted border-t border-border mt-8">
      <div className="w-full max-w-6xl mx-auto px-4 py-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          {/* Left Column */}
          <div className="space-y-3">
            <h3 className="font-bold text-foreground">🔐 Sécurité / Security</h3>
            <ul className="space-y-1 text-muted-foreground text-xs">
              <li>✓ Aucun paiement en ligne / No online payments</li>
              <li>✓ Aucun compte requis / No account needed</li>
              <li>✓ Accès Wi-Fi boutique uniquement / Store Wi-Fi only</li>
              <li>✓ Données sécurisées / Secured data</li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <h3 className="font-bold text-foreground">📞 En Boutique / In Store</h3>
            <ul className="space-y-1 text-muted-foreground text-xs">
              <li>💬 Parlez avec nos experts / Talk to our experts</li>
              <li>🎯 Négociez les prix / Negotiate prices</li>
              <li>📸 Demandez des détails / Ask for details</li>
              <li>🛍️ Essayez avant d'acheter / Try before buying</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-4">
          <p className="text-center text-xs text-muted-foreground">
            💎 Bijouterie - Catalogue Offline 2026
          </p>
          <p className="text-center text-xs text-muted-foreground mt-2">
            Connecté via: Wi-Fi CATALOGUE-OR | Offline Mode: ✓ Activé
          </p>
        </div>
      </div>
    </footer>
  )
}

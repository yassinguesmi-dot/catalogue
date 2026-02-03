export default function InfoPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto">
          <a href="/" className="inline-block mb-3 hover:opacity-75 transition">
            ← Retour / Back
          </a>
          <h1 className="text-2xl font-bold">ℹ️ Informations</h1>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* About */}
        <section className="space-y-3">
          <h2 className="text-2xl font-bold text-foreground">À Propos</h2>
          <p className="text-foreground">
            Bienvenue dans notre catalogue bijouterie en ligne, optimisé pour consultation en boutique.
          </p>
          <p className="text-muted-foreground text-sm">
            Welcome to our jewelry catalog, optimized for in-store consultation.
          </p>
        </section>

        {/* Collections */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">💎 Nos Collections</h2>

          <div className="space-y-3">
            <div className="border-l-4 border-amber-300 pl-4">
              <h3 className="font-bold text-lg text-foreground">🟡 Or / Gold</h3>
              <p className="text-sm text-muted-foreground">
                Collection de bijoux en or 18K et 21K. Chaque pièce est unique et travaillée avec soin.
              </p>
              <p className="text-xs text-muted-foreground italic mt-1">
                Collection of 18K and 21K gold jewelry. Each piece is unique and carefully crafted.
              </p>
            </div>

            <div className="border-l-4 border-slate-300 pl-4">
              <h3 className="font-bold text-lg text-foreground">⚪ Argent / Silver</h3>
              <p className="text-sm text-muted-foreground">
                Collection de bijoux en argent 925. Élégance et finesse pour tous les styles.
              </p>
              <p className="text-xs text-muted-foreground italic mt-1">
                Collection of 925 silver jewelry. Elegance and fineness for all styles.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="space-y-3 bg-muted rounded-lg p-4">
          <h2 className="text-xl font-bold text-foreground">💰 Tarification</h2>
          <ul className="space-y-2 text-sm text-foreground">
            <li>✓ Prix affichés pour consultation</li>
            <li>✓ Basés sur le cours du jour</li>
            <li>✓ Négociation possible en boutique</li>
            <li>✓ Variation selon le poids exact</li>
          </ul>
        </section>

        {/* Purchase Info */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">🛍️ Comment Acheter</h2>
          <ol className="space-y-2 text-sm text-foreground list-decimal list-inside">
            <li>Consultez le catalogue en boutique</li>
            <li>Découvrez les styles qui vous plaisent</li>
            <li>Parlez avec nos experts</li>
            <li>Essayez les pièces</li>
            <li>Négociez le prix si souhaité</li>
            <li>Passez commande ou repartez avec votre bijou</li>
          </ol>
        </section>

        {/* Guarantee */}
        <section className="space-y-3 bg-card rounded-lg p-4 border border-border">
          <h2 className="text-xl font-bold text-foreground">✅ Garantie & Authenticité</h2>
          <ul className="space-y-2 text-sm text-foreground">
            <li>✓ Tous les bijoux sont authentiques</li>
            <li>✓ Pureté certifiée (poinçon)</li>
            <li>✓ Workmanship garantie</li>
            <li>✓ Service après-vente disponible</li>
          </ul>
        </section>

        {/* Contact */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">📞 Nous Contacter</h2>
          <div className="space-y-2 text-sm">
            <p className="text-foreground">
              Vous avez des questions? Venez nous rencontrer en boutique!
            </p>
            <p className="text-muted-foreground text-xs">
              Questions? Visit us in store!
            </p>
            <p className="text-foreground font-semibold mt-3">
              📍 Adresse de la boutique
            </p>
            <p className="text-muted-foreground text-sm">
              [À compléter avec votre adresse]
            </p>
            <p className="text-foreground font-semibold mt-3">
              📞 Téléphone
            </p>
            <p className="text-muted-foreground text-sm">
              [À compléter avec votre numéro]
            </p>
            <p className="text-foreground font-semibold mt-3">
              🕐 Horaires
            </p>
            <p className="text-muted-foreground text-sm">
              [À compléter avec vos horaires]
            </p>
          </div>
        </section>

        {/* Security Notice */}
        <section className="space-y-3 bg-muted rounded-lg p-4">
          <h2 className="text-xl font-bold text-foreground">🔒 Sécurité</h2>
          <ul className="space-y-2 text-sm text-foreground">
            <li>✓ Catalogue accédé via Wi-Fi local uniquement</li>
            <li>✓ Aucune transaction en ligne</li>
            <li>✓ Aucune donnée personnelle requise</li>
            <li>✓ Mode offline - fonctionnel sans internet</li>
          </ul>
        </section>

        {/* Languages */}
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">🌐 Langues / Languages</h2>
          <p className="text-sm text-foreground">
            Ce catalogue est disponible en:
          </p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>🇫🇷 Français</li>
            <li>🇬🇧 English</li>
            <li>🇸🇦 العربية (Arabe)</li>
          </ul>
        </section>

        {/* Thank You */}
        <section className="text-center space-y-3 py-8">
          <p className="text-lg font-bold text-foreground">
            Merci de votre visite! 💎
          </p>
          <p className="text-sm text-muted-foreground">
            Thank you for visiting!
          </p>
          <p className="text-xs text-muted-foreground">
            شكرا لزيارتك
          </p>
          <a
            href="/"
            className="inline-block mt-4 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Retour au Catalogue / Back to Catalog
          </a>
        </section>
      </div>
    </main>
  )
}

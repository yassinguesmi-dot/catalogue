# 🔧 Guide d'Implémentation Technique

## Architecture du Projet

```
bijouterie-catalog/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Tailwind + design tokens
│   ├── page.tsx             # Catalogue principal
│   ├── admin/
│   │   └── page.tsx         # Admin panel (protégé par mot de passe)
│   ├── info/
│   │   └── page.tsx         # Page d'informations
│   └── qr/
│       └── page.tsx         # Génération QR code
├── components/
│   ├── ProductCard.tsx      # Composant produit
│   ├── CategoryNav.tsx      # Navigation catégories
│   ├── Header.tsx           # En-tête
│   └── Footer.tsx           # Pied de page
├── public/
│   └── products/            # Images des produits
├── SETUP_GUIDE.md           # Guide installation serveur
├── QUICK_START.md           # Démarrage rapide
└── IMPLEMENTATION_GUIDE.md  # Ce fichier
```

---

## Stack Technologique

### Frontend
- **Next.js 16**: Framework React
- **React 19.2**: UI Library
- **Tailwind CSS v4**: Styling
- **TypeScript**: Type safety
- **Lucide React**: Icons

### Tools
- **qrcode**: Génération QR
- **Image**: Optimisation images (Next.js native)

### Build & Deploy
- **Node.js**: Runtime
- **npm**: Package manager

---

## Design System

### Couleurs (Tokens)
Fichier: `/app/globals.css`

```css
:root {
  --background: oklch(0.98 0.001 70);      /* Crème (fond) */
  --foreground: oklch(0.2 0 0);            /* Noir (texte) */
  --primary: oklch(0.5 0.15 70);           /* Or (accent) */
  --secondary: oklch(0.6 0.05 240);        /* Argent (accent) */
  --muted: oklch(0.92 0.001 70);           /* Gris clair */
}
```

### Typography
- **Sans-serif**: Geist (headings + body)
- **Mono**: Geist Mono (code)

### Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

---

## Fonctionnalités

### 1. Catalogue Principal (`/app/page.tsx`)

**Structure:**
- Header avec nom boutique
- Filtrage par catégorie (Or/Argent/Tous)
- Grille produits responsive
- Footer avec infos sécurité

**Données:**
```javascript
const products = [
  {
    id: string,
    name: string,           // Français
    nameEn: string,         // Anglais
    nameAr: string,         // Arabe
    category: 'or' | 'argent',
    type: string,
    image: string,
    poids: string,          // ex: "4.5g"
    purete: string,         // ex: "18K" ou "925"
    prix: string,           // ex: "150 TND"
  }
]
```

### 2. Composants Réutilisables

#### ProductCard.tsx
```tsx
<ProductCard product={product} />
```
- Image optimisée
- Bilinguisme (FR/EN/AR)
- Prix mis en avant
- Badge catégorie

#### CategoryNav.tsx
```tsx
<CategoryNav 
  selectedCategory={category}
  onSelectCategory={setCategory}
/>
```
- Filtre interactif
- Animation transition
- États visuels clairs

### 3. QR Code Generator (`/app/qr/page.tsx`)

**Génération:**
- Library: `qrcode`
- Target: `http://catalogue.local`
- Format: Canvas → JPEG
- Qualité: 95% (impression)

**Actions:**
- 🖨️ Imprimer (print dialog)
- ⬇️ Télécharger (JPEG)

### 4. Admin Panel (`/app/admin/page.tsx`)

**Authentification:**
```javascript
const adminPassword = 'bijou2026'; // À CHANGER
```

**Fonctionnalités:**
- Protection par mot de passe
- Instructions de modification
- Liste produits
- Format code template

### 5. Page Info (`/app/info/page.tsx`)

- À propos de la boutique
- Collections disponibles
- Tarification
- Processus d'achat
- Garantie
- Sécurité & langues

---

## Processus d'Ajout de Produit

### Étape 1: Préparer l'image
```
1. Prendre une belle photo du bijou
2. Redimensionner: 400x400px ou 600x600px
3. Sauver en JPEG: /public/products/nom.jpg
```

### Étape 2: Ajouter au catalogue
```javascript
// /app/page.tsx
const products = [
  // ... autres produits
  {
    id: 'or-4',
    name: 'Bague Fiançailles',
    nameEn: 'Engagement Ring',
    nameAr: 'خاتم الخطبة',
    category: 'or',
    type: 'Bague / Ring',
    image: '/products/bague-fiancailles.jpg',
    poids: '5.8g',
    purete: '21K',
    prix: '850 DH',
  },
]
```

### Étape 3: Redémarrer
```bash
# Le serveur redémarre auto avec npm run dev
# Ou Ctrl+C → npm run dev
```

---

## Mise à Jour des Prix

### Quotidienne (30 secondes)

```javascript
// /app/page.tsx - Chercher le produit à modifier

{
  id: 'or-1',
  // ... autres champs
  prix: '150 TND',  // ← MODIFIER CETTE LIGNE
}
```

### Après modification:
1. Sauver le fichier (Ctrl+S)
2. Attendre 3-5 secondes (hot reload)
3. Rafraîchir le téléphone client (F5)

---

## Déploiement

### Build pour Production

```bash
# Build optimisé
npm run build

# Start en production
npm run start
```

### Export Static (Offline total)

```bash
# Générer HTML statique
npm run build
npm run export

# Copier le dossier 'out' sur le serveur web
cp -r out/* /var/www/html/
```

---

## Mobile Optimization

### Responsive Design
```css
/* Mobile-first approach */
.grid {
  @apply grid-cols-1 sm:grid-cols-2 gap-4;
}

/* Largeur max sur desktop */
.container {
  @apply max-w-6xl mx-auto;
}
```

### Touch Interactions
- Boutons min 44px height
- Padding suffisant
- Hitarea large pour doigts

### Performance
- Next.js Image optimization
- Lazy loading
- CSS minification (Tailwind)

---

## Sécurité

### Backend
- Pas de serveur API → Pas de risque d'injection
- Pas de base de données → Données en JSON statique
- Pas de authentification client → Aucune donnée sensible

### Frontend
- Pas de stockage localStorage (données publiques)
- Pas de tracking
- Pas de cookies (sauf optionnels)

### WiFi
- Recommandation: Protéger avec WPA2
- Mot de passe simple (ex: "bijou2026")
- MAC filtering (optionnel)

### Admin
- URL cachée (`/admin`)
- Mot de passe basique → **À renforcer**
- Pas de token JWT (simple auth stateless)

---

## Performance

### Optimisations appliquées
- ✅ Next.js Image (format automatique)
- ✅ CSS-in-JS (Tailwind atomic)
- ✅ Code splitting (Route-based)
- ✅ Static generation possible (via export)

### Metrics cibles
- **First Paint**: < 1s
- **Time to Interactive**: < 2s
- **Lighthouse Score**: > 90

---

## Multilingue (i18n)

### Architecture actuelle
Données bilingues dans chaque produit:

```javascript
{
  name: 'Bague',        // 🇫🇷
  nameEn: 'Ring',       // 🇬🇧
  nameAr: 'خاتم',      // 🇸🇦
}
```

### Affichage
```jsx
<h3>{product.name}</h3>
<p>{product.nameEn}</p>
<p>{product.nameAr}</p>
```

### Amélioration future
Utiliser `next-intl` pour i18n avancée (routes par langue)

---

## Maintenance

### Checklist quotidienne
- [ ] Vérifier cours or/argent
- [ ] MAJ prix si nécessaire
- [ ] Tester WiFi en boutique
- [ ] Vérifier logs serveur
- [ ] Backup des données

### Logs serveur
```bash
# Voir les logs en development
npm run dev
# Logs s'affichent en console

# Ou logs du serveur production
tail -f /var/log/apache2/access.log
```

### Backup
```bash
# Sauvegarder le projet
tar -czf backup-catalog-$(date +%Y%m%d).tar.gz .

# Sauvegarder les images
cp -r public/products/ backup-products/
```

---

## Troubleshooting Avancé

### Build échoue
```bash
# Clean cache
rm -rf .next
npm run build
```

### Images ne chargent pas
```bash
# Vérifier les chemins
ls -la public/products/
# Doit lister les images
```

### QR code invalide
```bash
# Régénérer depuis /qr
# Augmenter la taille de l'image lors de l'impression
```

### WiFi non stable
```bash
# Vérifier DNS
ping catalogue.local

# Redémarrer les services
sudo systemctl restart apache2
```

---

## Resources

- **Next.js**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **qrcode**: https://davidshimjs.github.io/qrcodejs/
- **Lucide Icons**: https://lucide.dev

---

**Version**: 1.0
**Last Updated**: Février 2026
**Status**: Production Ready ✅

Questions? Voir les autres guides (SETUP_GUIDE.md, QUICK_START.md)

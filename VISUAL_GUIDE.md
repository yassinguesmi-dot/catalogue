# 🎨 Guide Visuel - Bijouterie Catalog QR

## 1️⃣ User Flow - Comment ça marche?

```
BOUTIQUE
    │
    ├─ Client entre
    │   │
    │   ├─ Voit QR code
    │   │   (Vitrine / Comptoir)
    │   │
    │   └─ Scanne avec 📱
    │
    ├─ 📱 Téléphone Client
    │   │
    │   ├─ Se connecte WiFi
    │   │   (CATALOGUE-OR)
    │   │
    │   ├─ Ouvre navigateur
    │   │   http://catalogue.local
    │   │
    │   └─ Voit Catalogue
    │       ├─ 🟡 Or (Bagues, Bracelets...)
    │       ├─ ⚪ Argent (Colliers, Boucles...)
    │       └─ Chaque produit:
    │           ├─ Photo
    │           ├─ Poids
    │           ├─ Pureté (18K, 925...)
    │           └─ Prix
    │
    └─ Client parle avec Vendeur
        ├─ Discute prix
        ├─ Essaye les bijoux
        └─ Achète en boutique! 🎉
```

---

## 2️⃣ Pages du Site - Structure

```
┌─ http://catalogue.local
│
├─ 🏠 / (ACCUEIL)
│  │
│  ├─ [Header: Logo + WiFi Info]
│  │
│  ├─ Bienvenue (FR/EN/AR)
│  │  
│  ├─ [Filtres Catégories]
│  │  🟡 Tous    🟡 Or    ⚪ Argent
│  │
│  ├─ [Grille Produits - 2 colonnes mobile]
│  │  ┌─────────────────┐
│  │  │ [Image Produit] │
│  │  │ Bague Élégante  │
│  │  │ 4.5g | 18K      │
│  │  │ 450 DH          │
│  │  │ 💬 Négociable   │
│  │  └─────────────────┘
│  │
│  ├─ Info Sécurité
│  │  ✓ Prix actuels
│  │  ✓ Aucune transaction
│  │  ✓ WiFi sécurisé
│  │
│  ├─ Navigation Links
│  │  [ℹ️ Info] [📱 QR] [⚙️ Admin]
│  │
│  └─ [Footer: Sécurité + Credits]
│
├─ ℹ️ /info (INFORMATIONS)
│  │
│  ├─ À propos boutique
│  ├─ Collections Or/Argent
│  ├─ Comment acheter
│  ├─ Garantie
│  ├─ Contact & Horaires
│  └─ [Retour Accueil]
│
├─ 📱 /qr (QR CODE)
│  │
│  ├─ Affiche QR Code
│  │  ┌──────────┐
│  │  │ ██ █ ██ │ ← Code scannable
│  │  │ █  ░  █ │
│  │  │ ██ █ ██ │
│  │  └──────────┘
│  │
│  ├─ [Cible: http://catalogue.local]
│  │
│  ├─ [Boutons]
│  │  🖨️ Imprimer    ⬇️ Télécharger
│  │
│  └─ Instructions (PDF ready)
│
└─ ⚙️ /admin (ADMINISTRATION)
   │
   ├─ [🔒 Login Screen]
   │  Mot de passe: ●●●●●●●●
   │  [Se Connecter]
   │
   └─ [Dashboard] (Si connecté)
      │
      ├─ Instructions Modif
      ├─ Liste Produits + IDs
      ├─ Code Template Produit
      ├─ Checklist Quotidienne
      └─ [Déconnecter]
```

---

## 3️⃣ Layout Responsive - Mobile vs Desktop

### 📱 Mobile (< 640px)
```
┌──────────────────────────┐
│ 💎 Bijouterie            │ ← Header (sticky)
│ 📍 Boutique Locale       │
├──────────────────────────┤
│                          │
│ Bienvenue / Welcome      │
│ أهلا وسهلا              │
│                          │
├──────────────────────────┤
│ [✨ Tous] [🟡 Or]        │ ← Filtres
│ [⚪ Argent]              │
├──────────────────────────┤
│                          │
│ ┌────────────────────┐   │
│ │ [Photo Produit]    │   │ ← 1 colonne
│ │ Bague Élégante     │   │
│ │ Anglais            │   │
│ │ عربي              │   │
│ │ Bague / Ring       │   │
│ │ 4.5g | 18K        │   │
│ │ ┌──────────────┐   │   │
│ │ │ 450 DH       │   │   │
│ │ │ 💬 Négo.     │   │   │
│ │ └──────────────┘   │   │
│ └────────────────────┘   │
│                          │
│ ┌────────────────────┐   │
│ │ [Photo Produit]    │   │
│ │ Collier Raffiné    │   │
│ │ ...                │   │
│ └────────────────────┘   │
│                          │
├──────────────────────────┤
│ [ℹ️ Info] [📱 QR]        │ ← Nav (full width)
│ [⚙️ Admin]               │
├──────────────────────────┤
│ Footer (comprimé)        │
└──────────────────────────┘
```

### 💻 Desktop (> 1024px)
```
┌────────────────────────────────────────────┐
│ 💎 Bijouterie    │  📱 Scanner QR pour ...│ ← Header large
│ 📍 Boutique      │  للدخول عبر الإنترنت    │
├────────────────────────────────────────────┤
│                                            │
│         Bienvenue / Welcome                │ ← Centré
│                                            │
│   [✨ Tous] [🟡 Or] [⚪ Argent]           │ ← Filtres centrés
│                                            │
├────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐       │
│ │ [Produit]    │  │ [Produit]    │       │ ← 2 colonnes
│ │ Bague        │  │ Collier      │       │
│ │ 450 DH       │  │ 280 DH       │       │
│ └──────────────┘  └──────────────┘       │
│                                            │
│ ┌──────────────┐  ┌──────────────┐       │
│ │ [Produit]    │  │ [Produit]    │       │
│ │ Bracelet     │  │ Boucles      │       │
│ │ 680 DH       │  │ 180 DH       │       │
│ └──────────────┘  └──────────────┘       │
│                                            │
├────────────────────────────────────────────┤
│                                            │
│ [ℹ️ Info]  [📱 QR]  [⚙️ Admin]           │ ← Nav centrée
│                                            │
├────────────────────────────────────────────┤
│                   Footer                  │
└────────────────────────────────────────────┘
```

---

## 4️⃣ Processus Mise à Jour Prix

```
🌅 LE MATIN
    │
    ├─ Vérifier cours du jour
    │  (Banque / Site orfèvres)
    │
    └─ Exemple:
       Or 18K: 2000 DH/g → (+5%) → 2100 DH/g

⏰ AVANT OUVERTURE (30 secondes)
    │
    ├─ Ouvrir: /app/page.tsx
    │
    ├─ Chercher: prix: '450 DH'
    │
    ├─ Remplacer: prix: '472 DH'
    │
    ├─ Sauvegarder (Ctrl+S)
    │
    ├─ Attendre 5 sec
    │  (Serveur redémarre auto)
    │
    └─ F5 téléphone
       ✅ Catalogue mise à jour!

🏪 EN BOUTIQUE
    │
    └─ Clients voient les nouveaux prix! 💎
```

---

## 5️⃣ Architecture Système - Simplifié

```
┌─────────────────────────────────────────────────┐
│                BOUTIQUE PHYSIQUE                │
│                                                 │
│  [QR Code]  [WiFi Router]  [PC/Pi + Serveur]   │
│      │              │              │            │
│      └──────────────┴──────────────┘            │
│                     │                           │
│                     │ Local Network             │
│                     │ (192.168.1.0/24)          │
│                     │                           │
│  ┌──────────────────┴──────────────────┐       │
│  │                                     │       │
│  │  AUCUN ACCÈS À INTERNET             │       │
│  │  (Complètement offline)             │       │
│  │                                     │       │
│  └─────────────────────────────────────┘       │
│                                                 │
│            [CLIENT TÉLÉPHONE]                   │
│            ├─ Scanne QR                         │
│            ├─ Se connecte WiFi                  │
│            ├─ Ouvre http://catalogue.local      │
│            └─ Consulte catalogue                │
│                                                 │
└─────────────────────────────────────────────────┘

NO INTERNET
Offline Mode ✅
Secure ✅
Private ✅
```

---

## 6️⃣ Palette de Couleurs - Bijouterie Luxe

```
🟡 OR PRIMAIRE (Accent)
   Couleur: #8B7D4B (Doré)
   Utilisation: Buttons, Badges (Or), Headers
   
   ┌─────────────────────┐
   │ 450 DH              │ ← Primary CTA
   │ 💬 Négociable       │
   └─────────────────────┘

⚪ ARGENT (Accent secondaire)
   Couleur: #A9ADB5 (Gris bleuté)
   Utilisation: Badges (Argent), Links
   
   ┌─────────────────────┐
   │ ⚪ Argent / Silver  │ ← Badge
   └─────────────────────┘

🟤 FOND CRÈME (Background)
   Couleur: #FAF8F3 (Blanc crème)
   Utilisation: Page background
   
   Fond doux et luxe (pas blanc pur)

⬛ TEXTE NOIR (Foreground)
   Couleur: #1A1A1A (Noir profond)
   Utilisation: Tous les textes
   
   Bon contraste, lisible

🩶 GRIS CLAIR (Muted)
   Couleur: #E8E6E0 (Gris clair)
   Utilisation: Sections secondaires, Borders
   
   Séparation douce des sections
```

---

## 7️⃣ Structure de Données - Produit

```
PRODUIT
├─ id: 'or-1'                      ← Unique identifier
├─ name: 'Bague Élégante'          ← Français
├─ nameEn: 'Elegant Ring'          ← English
├─ nameAr: 'خاتم أنيق'             ← العربية
├─ category: 'or'                  ← Category (or / argent)
├─ type: 'Bague / Ring'            ← Type produit
├─ image: '/products/...'          ← Photo
├─ poids: '4.5g'                   ← Weight
├─ purete: '18K'                   ← Purity (18K/21K/925)
└─ prix: '450 DH'                  ← Price (à mettre à jour)

AFFICHAGE SUR LA PAGE
┌─────────────────────────────────┐
│ [Image Produit]                 │
│                                 │
│ 🟡 Or / Gold      ← Badge       │
│                                 │
│ Bague Élégante    ← Français    │
│ Elegant Ring      ← Anglais     │
│ خاتم أنيق         ← Arabe      │
│                                 │
│ Bague / Ring                    │ ← Type
│                                 │
│ Poids: 4.5g | Pureté: 18K      │ ← Specs
│                                 │
│ ┌─────────────────────────────┐ │
│ │ 450 DH                      │ │ ← Prix
│ │ 💬 Négociable               │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

---

## 8️⃣ Timeline d'Installation

```
JOUR 1
├─ 10 min: Git clone + npm install
├─ 5 min: npm run dev (test)
├─ 20 min: Ajouter produits + images
├─ 10 min: Générer QR code
└─ 5 min: Test avec téléphone
  
TOTAL: ~50 minutes
Result: ✅ Catalog opérationnel

JOUR 2
├─ 5 min: Générer QR haute résolution
├─ 10 min: Imprimer
├─ 15 min: Coller en vitrine
└─ 5 min: Vérifier WiFi
  
TOTAL: ~35 minutes
Result: ✅ QR codes en boutique

QUOTIDIEN
├─ 30 sec: Vérifier cours du jour
├─ 30 sec: Modifier /app/page.tsx
└─ 30 sec: F5 téléphone (refresh)
  
TOTAL: ~90 secondes (TRÈS rapide!)
Result: ✅ Prix toujours à jour
```

---

## 9️⃣ Checklist Installation Visuelle

```
PHASE 1: SETUP TECHNIQUE
┌─────────────────────────────────┐
│ □ npm install                   │
│ □ npm run dev                   │
│ □ Test http://localhost:3000    │
│ □ Toutes les pages accessibles  │
│ □ Images se chargent            │
└─────────────────────────────────┘
        ↓
PHASE 2: PERSONNALISATION
┌─────────────────────────────────┐
│ □ Ajouter produits or/argent    │
│ □ Ajouter images                │
│ □ Mettre à jour prix            │
│ □ Modifier infos boutique       │
│ □ Changer mot de passe admin    │
└─────────────────────────────────┘
        ↓
PHASE 3: QR CODE
┌─────────────────────────────────┐
│ □ Aller à /qr                   │
│ □ Générer QR                    │
│ □ Imprimer haute résolution     │
│ □ Tester scan avec vraie phone  │
│ □ Coller en vitrine             │
└─────────────────────────────────┘
        ↓
PHASE 4: LANCEMENT
┌─────────────────────────────────┐
│ □ WiFi configuré (CATALOGUE-OR) │
│ □ Serveur démarré               │
│ □ Test client: scanne QR        │
│ □ Test client: see products     │
│ □ Test client: filtre Or/Argent │
└─────────────────────────────────┘
        ↓
      ✅ LIVE!
```

---

## 🔟 Support Visuel - Où trouver quoi?

```
BESOIN?                    FICHIER À CONSULTER
─────────────────────────────────────────────
Démarrer rapidement    →   QUICK_START.md
Overview complet       →   README.md
Installation serveur   →   SETUP_GUIDE.md
Détails techniques     →   IMPLEMENTATION_GUIDE.md
Mise à jour prix       →   PRICE_UPDATE_TEMPLATE.md
Vue d'ensemble         →   PROJECT_OVERVIEW.md
Diagrammes visuels      →   VISUAL_GUIDE.md (CE FICHIER)
```

---

**Version**: 1.0
**Créé**: Février 2026
**Format**: Visuel & Simple

Prêt à voir votre bijouterie en action? 💎✨

Commencez par: QUICK_START.md

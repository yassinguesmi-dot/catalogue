# ⚡ Quick Start Guide - Catalog QR Bijouterie

## Démarrage Rapide / Quick Start

### 🎯 Objectif
Client → Scanne QR → Voit catalogue or/argent → Aucun internet nécessaire

---

## 🚀 Installation (5 minutes)

### Sur PC/Laptop (Simplest):
```bash
# 1. Cloner le projet
git clone <url> bijouterie-catalog
cd bijouterie-catalog

# 2. Installer dépendances
npm install

# 3. Lancer le serveur
npm run dev

# 4. Ouvrir dans navigateur
http://localhost:3000
```

### Sur Raspberry Pi:
```bash
# 1. Installer Node.js
sudo apt update && sudo apt install -y nodejs npm

# 2. Même commandes que ci-dessus
npm install && npm run dev
```

---

## 🎨 Customizer le Catalogue (2 minutes)

### Modifier les produits:
Fichier: `/app/page.tsx`

```javascript
const products = [
  {
    id: 'or-1',
    name: 'Bague Élégante',
    category: 'or',
    poids: '4.5g',
    purete: '18K',
    prix: '150 TND',  // ← MODIFIER ICI
  },
  // ... plus de produits
]
```

### Ajouter des images:
1. Mettre l'image dans `/public/products/`
2. Modifier le chemin dans `image: '/products/mon-image.jpg'`

---

## 📱 Générer QR Code (1 minute)

1. Lancer l'app: `npm run dev`
2. Aller sur: `http://localhost:3000/qr`
3. Cliquer: **🖨️ Imprimer** ou **⬇️ Télécharger**
4. Imprimer l'image QR
5. **Coller en boutique** (vitrine, comptoir, etc.)

---

## 🌐 Configuration WiFi Boutique

### Nom du réseau:
```
SSID: CATALOGUE-OR
```

### URL du catalogue:
```
http://catalogue.local
```

### Sur le routeur:
- SSID: `CATALOGUE-OR`
- Pas de mot de passe OU protéger
- IP serveur: **FIXE** (ex: 192.168.1.100)

---

## 💻 Mise à Jour des Prix (Quotidien - 30 sec)

1. Ouvrir `/app/page.tsx`
2. Ctrl+F: `prix: '150 TND'`
3. Remplacer le nombre
4. Ctrl+S (Save)
5. Le serveur redémarre auto (5 sec)
6. Rafraîchir le téléphone client

---

## 🔒 Sécurité & Authentification

### Admin Panel:
- URL: `http://catalogue.local/admin`
- Mot de passe par défaut: `bijou2026`
- **À CHANGER** dans `/app/admin/page.tsx`

### Accès client:
- Aucune donnée requise
- Aucune transaction possible
- Paiement en boutique uniquement

---

## 📊 Structure Produits

```javascript
{
  id: 'UNIQUE-ID',
  name: 'Nom français',
  nameEn: 'English name',
  nameAr: 'اسم عربي',
  category: 'or' ou 'argent',
  type: 'Bague / Ring',  // Catégorie
  image: '/products/nom-image.jpg',
  poids: '4.5g',
  purete: '18K' ou '925',
  prix: '450 DH',
}
```

---

## 🎯 Pages Disponibles

| URL | Fonction |
|-----|----------|
| `/` | Catalogue principal |
| `/info` | Informations boutique |
| `/qr` | Générer/imprimer QR code |
| `/admin` | Panneau d'administration |

---

## ✅ Checklist Quotidienne

- [ ] Vérifier les cours or/argent
- [ ] Mettre à jour les prix si nécessaire
- [ ] Redémarrer le serveur (si modif)
- [ ] Vérifier le WiFi en boutique
- [ ] Tester QR code avec téléphone

---

## 🛠️ Troubleshooting

| Problème | Solution |
|----------|----------|
| Serveur ne démarre | `npm install` + `npm run dev` |
| QR code invalide | Régénérer depuis `/qr` |
| Pas de WiFi | Redémarrer routeur |
| Page charge lentement | Vérifier signal WiFi |
| Produits ne s'affichent | Vérifier chemin images |

---

## 📞 Support & Docs

- **Setup complet**: Voir `SETUP_GUIDE.md`
- **Installation serveur**: Voir section 🖥️
- **Questions techniques**: Vérifier logs du serveur

---

## 🎓 Résumé Technique

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS
- **QR Code**: qrcode library
- **Mode**: Offline (aucune requête externe)
- **Responsive**: Mobile-first design

---

**Version**: 1.0
**Créé**: Février 2026
**Statut**: Production-ready ✅

Prêt à lancer? Bonne chance! 🚀💎

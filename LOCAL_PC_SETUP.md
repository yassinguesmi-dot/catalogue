# 💻 Guide Installation PC/Laptop Local - Bijouterie Catalogue

**Durée:** 10-15 minutes pour installation complète  
**Difficulté:** ⭐ Facile  
**Matériel:** 1 PC/Laptop + 1 Routeur Wi-Fi

---

## 📋 Pré-requis

### Checklist avant de commencer:
- [ ] PC/Laptop (Windows, Mac, ou Linux)
- [ ] Routeur Wi-Fi dans la boutique
- [ ] Téléphone pour tester
- [ ] Votre catalogue (fichiers v0)

---

## 🚀 ÉTAPE 1: Préparer votre PC (10 min)

### A. Installer Node.js (si pas encore fait)

**Pourquoi?** C'est le moteur qui fait tourner le catalogue.

1. Aller sur: https://nodejs.org
2. Télécharger **LTS** (Long Term Support) - Version stable
3. Cliquer **Suivant** jusqu'à fin
4. Redémarrer PC

**Vérifier installation:**
```bash
# Ouvrir Terminal/PowerShell
node --version
npm --version
```

✅ Si vous voyez des numéros (ex: v20.10.0) → OK!

---

### B. Télécharger votre Catalogue

**Option 1: Via ZIP (Easiest)**
1. Dans v0.app, cliquer **Download ZIP**
2. Extraire le dossier
3. Placer sur Bureau ou Documents

**Option 2: Via GitHub**
- Si vous avez un GitHub connecté dans v0

**Option 3: Via Git CLI**
```bash
git clone [votre-repo-url]
cd catalogue-bijouterie
```

---

## ⚡ ÉTAPE 2: Lancer le Serveur Local (3 min)

### A. Ouvrir Terminal/PowerShell

**Windows:**
- Appuyer sur `Win + R`
- Taper: `cmd` ou `powershell`
- Appuyer sur Entrée

**Mac:**
- Cmd + Espace
- Taper: `Terminal`
- Appuyer sur Entrée

**Linux:**
- Ctrl + Alt + T

### B. Aller dans votre dossier catalogue

```bash
# Remplacer par votre chemin réel
cd Desktop/catalogue-bijouterie
# ou
cd Documents/v0-catalogue
```

### C. Installer dépendances (première fois seulement)

```bash
npm install
```

⏳ Attendre 2-3 minutes (télécharge fichiers nécessaires)

### D. Lancer le serveur

```bash
npm run dev
```

**Vous devriez voir:**
```
> next dev

  ▲ Next.js 16.0.0
  - Local:        http://localhost:3000
```

✅ **Le serveur tourne!** Ne pas fermer cette fenêtre.

---

## 🌐 ÉTAPE 3: Trouver l'Adresse IP de votre PC (2 min)

C'est l'adresse que vos clients utiliseront pour accéder au catalogue.

### A. Trouver votre IP Locale

**Windows:**
```bash
# Nouvelle fenêtre Terminal/PowerShell
ipconfig
```

Chercher: `IPv4 Address` dans la section Wi-Fi (ex: `192.168.1.50`)

**Mac:**
```bash
ifconfig | grep inet
```

Chercher une adresse qui commence par `192.168.x.x` ou `10.0.x.x`

**Linux:**
```bash
hostname -I
```

### B. Note votre IP

**Exemple:** `192.168.1.50`

Garder cette adresse à proximité du PC!

---

## 📱 ÉTAPE 4: Tester sur votre Téléphone (2 min)

### A. Connecter téléphone au Wi-Fi boutique

1. Paramètres → Wi-Fi
2. Choisir le Wi-Fi de la boutique
3. Entrer le mot de passe (si demandé)

### B. Ouvrir Navigateur Téléphone

1. Ouvrir Chrome, Safari, ou Firefox
2. Taper dans la barre: `http://192.168.1.50:3000`
   - **Remplacer 192.168.1.50 par votre IP réelle**

**Résultat attendu:** Votre catalogue s'ouvre! 🎉

---

## 🔄 ÉTAPE 5: Adresse WiFi Simplifiée (Optionnel mais Recommandé)

Pour éviter de taper les chiffres, on peut utiliser un nom simple: `catalogue.local`

### A. Configuration Windows (PC)

1. Appuyer sur `Win + R`
2. Taper: `services.msc`
3. Chercher: **mDNS Responder** ou **Bonjour**
4. Vérifier que c'est **Running** (actif)

Si pas trouvé, installer **iTunes** (incluus mDNS) ou **Bonjour Imprimer Services**

### B. Configuration Mac

✅ Automatique! Utiliser directement: `http://catalogue.local:3000`

### C. Configuration Linux

```bash
sudo apt install avahi-daemon
sudo systemctl start avahi-daemon
```

### D. Tester sur Téléphone

Au lieu de taper: `http://192.168.1.50:3000`

Taper simplement: `http://catalogue.local:3000`

✅ Plus facile pour les clients!

---

## 🎯 ÉTAPE 6: Générer QR Code (5 min)

Maintenant qu'on a l'adresse, créer un QR code à imprimer.

### A. Accéder Page QR

1. Sur votre PC, aller à: `http://localhost:3000/qr`
2. Cliquer: **Générer QR Code** (si dispo)

### B. Alternatives - Générateur QR Online

Utiliser **qr-code-generator.com**:
1. Aller sur: https://www.qr-code-generator.com
2. Coller votre URL:
   - Si `.local` fonctionne: `http://catalogue.local:3000`
   - Sinon: `http://192.168.1.50:3000`
3. Télécharger le QR en PNG/PDF
4. Imprimer (taille: 10x10 cm minimum)

### C. Tester QR Code

1. Téléphone connecté Wi-Fi boutique
2. Ouvrir app Caméra
3. Scanner le QR code
4. Cliquer le lien → Catalogue s'ouvre ✅

---

## 💾 ÉTAPE 7: Mise à Jour Prix Quotidienne (30 sec)

Le PC doit rester allumé. Pour mettre à jour les prix:

### A. Ouvrir Code

1. Ouvrir **VS Code** (ou éditeur de texte)
2. Ouvrir le dossier du catalogue
3. Naviguer: `app/page.tsx`

### B. Chercher et Remplacer

1. Ctrl+F: `prix: '150 TND'`
2. Changer le nombre
3. Ctrl+S (Enregistrer)

### C. Serveur Redémarre Auto

- Attendre 2-3 secondes
- Rafraîchir téléphone: F5
- Nouveau prix s'affiche ✅

---

## 🔧 Commandes Utiles

### Relancer le serveur
```bash
# Dans Terminal
Ctrl + C  # Arrêter
npm run dev  # Redémarrer
```

### Build pour Production (optionnel, plus rapide)
```bash
npm run build
npm start
```

### Arrêter le serveur complètement
```bash
Ctrl + C  # Dans Terminal
```

---

## 🟡 Problèmes Courants & Solutions

### ❌ "Cannot find module..."
**Solution:**
```bash
npm install
```

### ❌ Port 3000 déjà utilisé
**Solution 1:** Arrêter autre app utilisant port 3000
**Solution 2:** Changer port:
```bash
npm run dev -- -p 4000
# Accès: http://192.168.1.50:4000
```

### ❌ Téléphone ne voit pas l'IP
**Solution:**
1. Vérifier qu'il est sur **même Wi-Fi** que PC
2. Vérifier IP est correcte (`ipconfig` sur PC)
3. Désactiver Firewall temporairement (Windows)
4. Restart router Wi-Fi

### ❌ QR code ne fonctionne pas
**Solution:**
1. Vérifier téléphone est connecté Wi-Fi
2. Tester URL manuellement d'abord
3. Si `.local` ne marche pas → utiliser l'IP numérique

### ❌ Catalogue ne se met pas à jour après édition prix
**Solution:**
1. Ctrl+S (Enregistrer le fichier)
2. Attendre 3-5 secondes
3. F5 sur téléphone (rafraîchir)
4. Vider cache navigateur si besoin

---

## 🛡️ Sécurité & Bonnes Pratiques

### ✅ À FAIRE

- [x] PC reste allumé en boutique (ou mise en veille minimale)
- [x] Router Wi-Fi sécurisé avec mot de passe
- [x] Backup prices quotidien (copie prix du jour dans txt)
- [x] Redémarrer routeur une fois par semaine

### ❌ À ÉVITER

- [ ] Laisser PC en veille prolongée
- [ ] Partager Wi-Fi avec clientèle (créer réseau séparé si possible)
- [ ] Ne pas mettre à jour pendant clients actifs
- [ ] Oublier d'actualiser prix le matin

---

## 📋 Checklist Démarrage Quotidien

**Matin (5 min):**
- [ ] Allumer PC
- [ ] Vérifier Wi-Fi routeur allumé
- [ ] Terminal: `npm run dev`
- [ ] Attendre "Local: http://localhost:3000"
- [ ] Vérifier prix à jour (si changement de cours)

**Midi/Soir:**
- [ ] Mettre à jour prix si besoin
- [ ] Tester scan QR (1 fois)

**Fermeture:**
- [ ] Arrêter serveur: Ctrl+C
- [ ] Arrêter PC (optionnel)
- [ ] Laisser routeur allumé

---

## 🎯 Résumé Architecture

```
WI-FI ROUTEUR (Boutique)
├── PC/Laptop
│   └── Node.js Server (port 3000)
│       └── Catalogue HTML/CSS/JS
│
└── Téléphones Clients
    └── Scanner QR
        └── Accès http://192.168.1.50:3000
            └── Voient catalogue + prix
```

---

## 📞 Support & Next Steps

**Tout fonctionne?** ✅
1. Imprimer QR codes
2. Coller en boutique
3. Mettre à jour prix chaque matin (30 sec)

**Problème?**
1. Consulter section "Problèmes Courants"
2. Relancer terminal: `npm run dev`
3. Vérifier IP: `ipconfig` (Windows) ou `ifconfig` (Mac)
4. Tester sur téléphone manuellement d'abord

**Envie d'améliorations?**
- Ajouter plus de produits dans `/app/page.tsx`
- Customiser couleurs dans `/app/globals.css`
- Ajouter pages info/admin via `/app/info` et `/app/admin`

---

**Bon chance avec votre catalogue! 💎**

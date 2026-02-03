# 📅 Guide Mise à Jour Quotidienne - PC Local

**Temps:** 30 secondes par jour  
**Fréquence:** Chaque matin avant ouverture

---

## 🌅 Matin - 5 Minutes Avant Ouverture

### 1️⃣ Allumer le PC (si éteint)

Attendre que Windows/Mac démarre complètement.

### 2️⃣ Vérifier Wi-Fi Routeur

- Regarder le routeur: voyants allumés? ✅
- Si non → Redémarrer routeur (attendre 2 min)

### 3️⃣ Lancer le Serveur Catalogue

**Windows:**
- Double-cliquer: `START_SERVER.bat`
- Fenêtre noire s'ouvre
- Attendre: "Local: http://localhost:3000"

**Mac/Linux:**
- Ouvrir Terminal
- Taper: `./start-server.sh`
- Attendre: "Local: http://localhost:3000"

**À ce stade:** ✅ Le catalogue est actif!

---

## 📊 Mettre à Jour les Prix

**Si le cours du jour a changé:**

### Étape 1: Ouvrir l'Éditeur de Code

**Option A - VS Code (Recommandé):**
1. Télécharger: https://code.visualstudio.com
2. Installer
3. Fichier → Open Folder → Sélectionner le dossier catalogue
4. Voilà!

**Option B - Bloc-notes Windows:**
1. Clic droit sur: `app/page.tsx`
2. Ouvrir avec → Bloc-notes
3. Fonctionne, mais moins pratique

**Option C - TextEdit Mac:**
1. Finder → app/page.tsx
2. Clic droit → Ouvrir avec → TextEdit

### Étape 2: Localiser les Prix

1. Ctrl+F (Cmd+F sur Mac)
2. Chercher: `prix: '150 TND'`
   - C'est le premier produit (Bague Or)

### Étape 3: Remplacer le Prix

**Avant:**
```javascript
prix: '150 TND',
```

**Après (exemple: cours augmente):**
```javascript
prix: '155 TND',  // Augmenté de 5 TND
```

### Étape 4: Enregistrer le Fichier

- **Ctrl+S** (Windows/Linux)
- **Cmd+S** (Mac)

### Étape 5: Attendre la Mise à Jour

- Terminal affiche: "recompiled successfully" ou similaire
- Cela prend 2-3 secondes
- ✅ Serveur a redémarré avec les nouveaux prix!

### Étape 6: Tester sur Téléphone

1. Téléphone connecté Wi-Fi boutique
2. Ouvrir navigateur
3. Aller à: `http://192.168.1.50:3000` (remplacer IP)
4. Vérifier prix mis à jour ✅

---

## 📱 Format Prix - Explication

### Structure Fichier page.tsx

```javascript
const products = [
  {
    id: 'or-1',
    name: 'Bague Élégante',
    category: 'or',
    poids: '4.5g',
    purete: '18K',
    prix: '150 TND',    ← C'EST CETTE LIGNE
  },
  // ... autres produits ...
]
```

### Formule Rapide Calcul Prix

```
Prix TND = (Poids × Cours Gramme) + Frais Maçon
```

**Exemple:**
```
Or 18K: 33 TND/gramme
Maçon: 1.5 TND

Bague 4.5g:
(4.5 × 33) + 1.5 = 148.5 → Arrondir à 150 TND
```

---

## 📝 Tous les Produits du Catalogue

### Or (🟡)

| ID | Produit | Poids | Pureté | Rechercher | Remplacer par |
|---|---|---|---|---|---|
| or-1 | Bague Élégante | 4.5g | 18K | `prix: '150 TND'` | Nouveau prix |
| or-2 | Bracelet Or | 8g | 21K | `prix: '225 TND'` | Nouveau prix |
| or-3 | Boucles Or | 3.2g | 18K | `prix: '130 TND'` | Nouveau prix |

### Argent (⚪)

| ID | Produit | Poids | Pureté | Rechercher | Remplacer par |
|---|---|---|---|---|---|
| argent-1 | Collier Raffiné | 12g | 925 | `prix: '95 TND'` | Nouveau prix |
| argent-2 | Bracelet Argent | 15g | 925 | `prix: '110 TND'` | Nouveau prix |
| argent-3 | Boucles Argent | 5g | 925 | `prix: '60 TND'` | Nouveau prix |

---

## 💡 Conseils Pratiques

### Imprimer le Tableau Ci-Dessus

Coller à côté du PC pour référence rapide.

### Créer un Log des Prix

Fichier: `PRIX_LOG.txt` dans le dossier catalogue

**Format:**
```
2026-02-02 (Mardi)
Or 18K: 33 TND/g → Bagues: 150 TND, Bracelets: 225 TND
Argent 925: 0.75 TND/g → Colliers: 95 TND

2026-02-03 (Mercredi)
Or 18K: 33.2 TND/g → Bagues: 152 TND, Bracelets: 227 TND
Argent 925: 0.76 TND/g → Colliers: 96 TND
```

### Template pour Chaque Jour

Copier-coller ce modèle:
```
[DATE] ([JOUR])
Or 18K: [COURS]/g → Bagues: [PRIX1] TND, Bracelets: [PRIX2] TND
Argent 925: [COURS]/g → Colliers: [PRIX3] TND
```

---

## 🔄 Mettre à Jour Plusieurs Produits

Si plusieurs prix changent d'un coup:

### Méthode Rapide - Find & Replace

1. Ctrl+H (Ouvrir Find & Replace)
2. Chercher: `prix: '150 TND'`
3. Remplacer par: `prix: '155 TND'`
4. Cliquer: **Replace All** (remplacer tout)

⚠️ **ATTENTION:** Cela change TOUS les produits au même prix!

### Meilleure Méthode - Un par Un

1. Ctrl+F
2. Chercher le prix exact du produit
3. Vérifier c'est le bon produit
4. Changer
5. Ctrl+S
6. Répéter pour produit suivant

**C'est plus sûr!**

---

## 🚨 Erreurs Courantes & Fixes

### ❌ "J'ai modifié le prix mais il ne s'affiche pas"

**Causes possibles:**

1. **Fichier pas enregistré**
   - Vérifier: Y a-t-il un point blanc à côté du nom de fichier? (non sauvegardé)
   - Solution: Ctrl+S

2. **Navigateur en cache**
   - Solution: F5 (rafraîchir)
   - Ou: Ctrl+Shift+R (vider cache)
   - Ou: Ctrl+Maj+Suppr → Vider cache

3. **Serveur pas redémarré**
   - Solution: Terminal doit afficher "recompiled"
   - Si non: Fermer terminal → Relancer `npm run dev`

### ❌ "Impossible de trouver le prix dans le fichier"

**Solution:**
1. Ctrl+F: `'TND'` (chercher tous les prix)
2. Naviguer avec flèches bas/haut
3. Identifier le produit

### ❌ "J'ai cassé le fichier en éditant"

**Solution rapide:**
1. Ctrl+Z (annuler)
2. Ou: Recharger le fichier sans sauvegarder
3. Réessayer plus doucement

---

## 📞 Arbre de Dépannage Rapide

```
Le prix s'affiche pas?
├─ Fichier est-il sauvegardé (Ctrl+S)?
│  └─ NON → Enregistrer
│  └─ OUI → Suite
├─ Terminal affiche "recompiled"?
│  └─ NON → Attendre 3 sec / Fermer-relancer terminal
│  └─ OUI → Suite
├─ Navigateur affiche nouveau prix?
│  └─ NON → F5 (rafraîchir) + Vider cache
│  └─ OUI → ✅ SUCCÈS!
```

---

## 📋 Checklist Quotidienne

**Chaque Matin:**
- [ ] Allumer PC
- [ ] Vérifier Wi-Fi routeur
- [ ] Lancer: `npm run dev` (ou double-cliquer START_SERVER.bat)
- [ ] Attendre: "Local: http://localhost:3000"
- [ ] Vérifier prix du jour vs catalogue
- [ ] Si changement → Mettre à jour (`Ctrl+F`, `Ctrl+S`)
- [ ] Tester 1 fois sur téléphone

**Pendant la Journée:**
- [ ] Laisser PC allumé
- [ ] Ne pas fermer Terminal
- [ ] Mettre à jour prix si cours change (rare)

**Fermeture:**
- [ ] Arrêter serveur: `Ctrl+C` dans Terminal
- [ ] Éteindre PC (optionnel) ou laisser en veille

---

## 🎯 Format Final - Checklist Édition

**Avant de sauvegarder:**
```javascript
✅ "prix: '155 TND'" ← Nombres uniquement, pas de texte
✅ Virgule après la valeur (,)
✅ Pas d'accent dans la valeur
✅ Guillemets correctement fermés ('')
```

**Mauvais:**
```javascript
❌ prix: 155 TND        ← Pas entre guillemets
❌ prix: '155TND'       ← Pas d'espace
❌ prix: '155 dinars'   ← Texte supplémentaire
❌ prix: 155 TND'       ← Guillemet fermé manquant
```

---

**Vous êtes prêt! Mettez à jour vos prix en 30 secondes chaque matin! 💎**

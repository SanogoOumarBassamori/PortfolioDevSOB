# 🚀 Portfolio Développeur - SANOGO

Un portfolio professionnel moderne, responsive et optimisé pour présenter vos compétences de développeur Full Stack.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 📋 Table des matières

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Structure du projet](#structure-du-projet)
- [Installation](#installation)
- [Personnalisation](#personnalisation)
- [Déploiement](#déploiement)
- [Technologies utilisées](#technologies-utilisées)
- [Checklist Accessibilité & SEO](#checklist-accessibilité--seo)
- [Support](#support)

## 🎯 Aperçu

Ce portfolio est un site web one-page moderne et professionnel conçu pour présenter vos compétences, projets, formation et expériences en tant que développeur. Il comprend :

- ✨ Design moderne et épuré
- 📱 Entièrement responsive (mobile-first)
- 🌓 Mode sombre/clair avec sauvegarde des préférences
- 🎨 Animations fluides et engageantes
- ♿ Accessible (WCAG basics)
- 🔍 Optimisé SEO
- ⚡ Performance optimale

## ✨ Fonctionnalités

### Interface utilisateur
- **Navigation fixe** avec liens actifs selon la section
- **Menu mobile** avec animation burger
- **Mode sombre/clair** avec basculement instantané et sauvegarde localStorage
- **Smooth scroll** avec offset pour le header fixe
- **Animations au scroll** (fade-in, slide-in)
- **Bouton scroll-to-top** qui apparaît après un certain scroll

### Sections
1. **Hero** - Introduction avec nom, titre, description et boutons CTA
2. **À propos** - Présentation détaillée avec statistiques
3. **Compétences** - Langages, frameworks, outils avec barres de progression
4. **Projets** - Galerie de projets avec filtres (Tous, Web, Mobile, Backend)
5. **Formation** - Timeline de parcours académique
6. **Activités** - Responsabilités et engagement
7. **Contact** - Formulaire avec validation et informations de contact

### Fonctionnalités JavaScript
- ✅ Validation du formulaire de contact
- ✅ Envoi via `mailto:` ou sauvegarde en localStorage
- ✅ Filtres de projets avec animations
- ✅ Animation des barres de compétences au scroll
- ✅ Animation des compteurs dans la section À propos
- ✅ Copie de l'email au clic (clipboard API)
- ✅ Lazy loading des images
- ✅ Easter egg : palette alternative avec code Konami

## 📁 Structure du projet

```
PortfolioDevSOB/
│
├── index.html              # Page HTML principale
├── README.md               # Ce fichier
├── CONTENU.md             # Contenu textuel en français (2 versions)
│
├── css/
│   └── styles.css         # Feuille de styles principale
│
├── js/
│   └── main.js            # Script JavaScript principal
│
└── assets/
    ├── images/
    │   ├── profile.jpg    # Photo de profil
    │   ├── about.jpg      # Image section À propos
    │   ├── project-1.jpg  # Image projet 1
    │   ├── project-2.jpg  # Image projet 2
    │   └── project-3.jpg  # Image projet 3
    │
    ├── icons/
    │   └── favicon.svg    # Favicon du site
    │
    └── cv/
        └── SANOGO_CV.pdf  # Votre CV au format PDF
```

## 🛠️ Installation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Un éditeur de code (VS Code recommandé)

### Étapes

1. **Cloner ou télécharger le projet**
   ```bash
   git clone https://github.com/VOTRE-USERNAME/PortfolioDevSOB.git
   cd PortfolioDevSOB
   ```

2. **Ouvrir le projet**
   - Double-cliquez sur `index.html` pour ouvrir dans votre navigateur
   - OU utilisez un serveur local :
   ```bash
   # Avec Python 3
   python -m http.server 8000

   # Avec Node.js (nécessite http-server)
   npx http-server

   # Avec l'extension Live Server de VS Code
   # Clic droit sur index.html > Open with Live Server
   ```

3. **Accéder au site**
   - Ouvrez votre navigateur à l'adresse indiquée (ex: `http://localhost:8000`)

## 🎨 Personnalisation

### 1. Informations personnelles

**Fichier :** `index.html`

Recherchez et modifiez :
- Votre nom complet (ligne ~40, ~65, ~80)
- Email (ligne ~710, ~714)
- Téléphone (ligne ~721, ~725)
- Localisation (ligne ~732)
- Liens réseaux sociaux (lignes ~94-120, ~830-860)

```html
<!-- Exemple ligne 65 -->
<h1 class="home__name">VOTRE NOM COMPLET</h1>

<!-- Exemple ligne 714 -->
<a href="mailto:votre.email@example.com">votre.email@example.com</a>
```

### 2. Contenu textuel

Le fichier `CONTENU.md` contient tout le texte du site en 2 versions (formelle et personnelle).

**Sections à personnaliser :**
- Phrase d'accroche Hero
- Descriptions "À propos"
- Descriptions des projets
- Informations de formation (établissements, dates)
- Descriptions d'activités

Copiez le texte de votre choix depuis `CONTENU.md` et collez-le dans `index.html`.

### 3. Photos et images

Remplacez les images placeholder dans `/assets/images/` :

- **profile.jpg** - Votre photo de profil (400x400px recommandé)
- **about.jpg** - Image pour la section À propos (600x500px)
- **project-1.jpg** - Capture d'écran projet 1 (400x300px)
- **project-2.jpg** - Capture d'écran projet 2 (400x300px)
- **project-3.jpg** - Capture d'écran projet 3 (400x300px)

> **Astuce :** Utilisez des outils comme [TinyPNG](https://tinypng.com/) pour optimiser vos images.

### 4. CV PDF

Ajoutez votre CV dans `/assets/cv/` :
- Nommez-le `SANOGO_CV.pdf` (ou modifiez le nom dans `index.html` ligne ~82)

### 5. Palettes de couleurs

**Fichier :** `css/styles.css`

#### Palette Professionnelle (défaut)
Lignes 8-20 dans `:root`
```css
--primary-color: #06b6d4;        /* Cyan */
--secondary-color: #334155;       /* Bleu anthracite */
```

#### Palette Alternative (verte)
Lignes 54-60 dans `body.alt-theme`
```css
--primary-color: #10b981;         /* Vert émeraude */
--secondary-color: #374151;       /* Gris chaud */
```

**Pour changer de palette par défaut**, modifiez les valeurs dans `:root`.

### 6. Typographie

**Fichier :** `css/styles.css`

Ligne 1 : Import Google Fonts
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap');
```

Lignes 26-27 : Variables de police
```css
--body-font: 'Inter', sans-serif;
--title-font: 'Poppins', sans-serif;
```

**Alternatives recommandées :**
- **Roboto + Montserrat**
- **Open Sans + Raleway**
- **Lato + Nunito**

### 7. Projets

Pour ajouter/modifier des projets, éditez la section **PROJECTS** dans `index.html` (lignes ~380-500).

```html
<article class="project__card" data-category="web">
    <div class="project__img">
        <img src="assets/images/votre-projet.jpg" alt="Description">
        <div class="project__overlay">
            <a href="URL_DU_PROJET" class="project__button">...</a>
        </div>
    </div>
    <div class="project__content">
        <h3 class="project__title">Nom du projet</h3>
        <p class="project__description">Description...</p>
        <div class="project__technologies">
            <span class="project__tech">Tech1</span>
            <span class="project__tech">Tech2</span>
        </div>
    </div>
</article>
```

**Catégories disponibles :** `web`, `mobile`, `backend`, ou créez la vôtre.

### 8. Compétences

Modifiez les compétences dans `index.html` (lignes ~310-380).

Pour les barres de progression, changez la classe `skill__percentage--XX` :
```html
<!-- 85% -->
<span class="skill__percentage skill__percentage--85"></span>
```

Classes disponibles : `--65`, `--70`, `--75`, `--80`, `--85`

Pour d'autres pourcentages, ajoutez dans `css/styles.css` :
```css
.skill__percentage--90 { width: 90%; }
```

## 🌐 Déploiement

### Option 1 : GitHub Pages (Recommandé)

1. **Créer un dépôt GitHub**
   - Allez sur [github.com](https://github.com) et créez un nouveau dépôt
   - Nommez-le `votre-username.github.io` ou n'importe quel nom

2. **Pousser le code**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio"
   git branch -M main
   git remote add origin https://github.com/VOTRE-USERNAME/NOM-DU-REPO.git
   git push -u origin main
   ```

3. **Activer GitHub Pages**
   - Allez dans **Settings** > **Pages**
   - Source : `main` branch, dossier `/` (root)
   - Cliquez sur **Save**

4. **Accéder au site**
   - Votre site sera disponible à : `https://VOTRE-USERNAME.github.io/NOM-DU-REPO/`
   - (ou `https://VOTRE-USERNAME.github.io/` si nommé `votre-username.github.io`)

### Option 2 : Netlify

1. **Créer un compte** sur [netlify.com](https://www.netlify.com/)

2. **Déployer**
   - Cliquez sur **Add new site** > **Deploy manually**
   - Glissez-déposez le dossier du projet
   - OU connectez votre dépôt GitHub pour déploiement automatique

3. **Personnaliser le domaine** (optionnel)
   - Allez dans **Domain settings**
   - Configurez un sous-domaine personnalisé

### Option 3 : Vercel

1. **Créer un compte** sur [vercel.com](https://vercel.com/)

2. **Importer le projet**
   - Cliquez sur **New Project**
   - Importez depuis GitHub ou uploadez le dossier

3. **Déployer**
   - Vercel déploie automatiquement
   - Chaque push sur `main` déclenche un nouveau déploiement

### Option 4 : Hébergement classique (FTP)

Pour un hébergeur traditionnel :

1. Téléchargez tous les fichiers via FTP
2. Placez-les dans le dossier `public_html` ou `www`
3. Votre site sera accessible via votre nom de domaine

## 🛠️ Technologies utilisées

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec variables CSS, Grid, Flexbox
- **JavaScript (Vanilla)** - Pas de framework, code pur et optimisé

### Polices
- **Google Fonts** - Inter (texte) + Poppins (titres)

### Icônes
- **SVG inline** - Icônes vectorielles optimisées

### Outils recommandés
- **VS Code** - Éditeur de code
- **Live Server** - Extension VS Code pour serveur local
- **Chrome DevTools** - Débogage et tests responsive

## ✅ Checklist Accessibilité & SEO

### Accessibilité (WCAG Basics)

- [x] **Contraste des couleurs** - Ratio minimum 4.5:1 pour le texte
- [x] **Navigation au clavier** - Tous les éléments interactifs accessibles au Tab
- [x] **Focus visible** - Bordure visible sur les éléments focusés
- [x] **Attributs ARIA** - `aria-label` sur les boutons d'icônes
- [x] **Texte alternatif** - Attributs `alt` sur toutes les images
- [x] **Structure sémantique** - `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- [x] **Tailles de police** - Minimum 16px pour le corps de texte
- [x] **Zones de clic** - Minimum 44x44px pour les boutons/liens

### SEO

- [x] **Meta tags essentiels**
  - `<title>` descriptif
  - `<meta name="description">` (150-160 caractères)
  - `<meta name="keywords">`
  - `<meta name="author">`

- [x] **Open Graph** (partage réseaux sociaux)
  - `og:title`, `og:description`, `og:type`, `og:image`

- [x] **Balises sémantiques** - Hiérarchie `<h1>` à `<h3>` correcte

- [x] **URLs propres** - Ancres avec `id` descriptifs

- [x] **Performance**
  - Images optimisées
  - CSS/JS minifiable
  - Lazy loading sur les images

### Performance

**Recommandations supplémentaires :**

1. **Minifier CSS/JS** en production
   ```bash
   # Utiliser des outils comme :
   npx minify css/styles.css > css/styles.min.css
   npx minify js/main.js > js/main.min.js
   ```

2. **Optimiser les images**
   - Utilisez WebP au lieu de JPG/PNG (50-80% plus léger)
   - Outils : [Squoosh](https://squoosh.app/), [TinyPNG](https://tinypng.com/)

3. **Charger les scripts en asynchrone**
   ```html
   <script src="js/main.js" defer></script>
   ```

## 📱 Breakpoints Responsive

Le site est optimisé pour ces tailles d'écran :

| Breakpoint | Taille | Description |
|------------|--------|-------------|
| Mobile S | < 350px | Très petits écrans |
| Mobile | < 768px | Smartphones |
| Tablet | < 968px | Tablettes |
| Desktop | < 1200px | Écrans moyens |
| Large | ≥ 1200px | Grands écrans |

**Test :** Utilisez Chrome DevTools (F12) > Toggle device toolbar (Ctrl+Shift+M)

## 🎨 Palettes de couleurs

### Palette Professionnelle (Défaut)

| Couleur | Hex | Usage |
|---------|-----|-------|
| Cyan | `#06b6d4` | Primaire (boutons, liens) |
| Cyan foncé | `#0891b2` | Hover, dégradés |
| Cyan clair | `#67e8f9` | Accents |
| Bleu anthracite | `#334155` | Secondaire (footer) |
| Bleu anthracite foncé | `#1e293b` | Fonds sombres |

### Palette Alternative (Verte sobre)

| Couleur | Hex | Usage |
|---------|-----|-------|
| Vert émeraude | `#10b981` | Primaire |
| Vert émeraude foncé | `#059669` | Hover |
| Vert émeraude clair | `#6ee7b7` | Accents |
| Gris chaud | `#374151` | Secondaire |
| Gris chaud foncé | `#1f2937` | Fonds |

**Activation :** Ajoutez `class="alt-theme"` au `<body>` ou utilisez le code Konami ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA

## 🐛 Dépannage

### Le site ne s'affiche pas correctement
- Vérifiez que tous les fichiers sont dans les bons dossiers
- Ouvrez la console (F12) pour voir les erreurs
- Vérifiez les chemins des fichiers CSS/JS/images

### Les images ne s'affichent pas
- Vérifiez que les images existent dans `/assets/images/`
- Vérifiez les chemins dans `index.html`
- Vérifiez les extensions (`.jpg`, `.png`, `.svg`)

### Le formulaire ne fonctionne pas
- Vérifiez que l'email est configuré dans `js/main.js` ligne ~220
- Pour un vrai envoi, intégrez un service comme [Formspree](https://formspree.io/) ou [EmailJS](https://www.emailjs.com/)

### Le mode sombre ne se sauvegarde pas
- Vérifiez que le localStorage est activé dans votre navigateur
- Testez en navigation normale (pas en mode privé)

## 📝 Changelog

### Version 1.0.0 (2024)
- ✅ Version initiale du portfolio
- ✅ Design responsive mobile-first
- ✅ Mode sombre/clair
- ✅ Animations et transitions
- ✅ Formulaire de contact
- ✅ Filtres de projets
- ✅ Optimisations SEO et accessibilité

## 🤝 Support

Pour toute question ou problème :

1. Vérifiez ce README en détail
2. Consultez le fichier `CONTENU.md` pour le contenu textuel
3. Inspectez le code source (commentaires détaillés)
4. Ouvrez une issue sur GitHub

## 📄 Licence

Ce projet est libre d'utilisation pour un usage personnel et professionnel.

**Crédits :** Si vous utilisez ce template, une mention serait appréciée mais non obligatoire.

---

**Fait avec ❤️ par SANOGO**

Bonne chance avec votre portfolio ! 🚀

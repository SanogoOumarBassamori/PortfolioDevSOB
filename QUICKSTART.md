# 🚀 Guide de démarrage rapide - Portfolio SANOGO

## ⚡ En 5 minutes

### 1. Personnaliser vos informations (OBLIGATOIRE)

Ouvrez `index.html` et modifiez :

```html
<!-- Ligne ~65 : Votre nom -->
<h1 class="home__name">VOTRE PRÉNOM SANOGO</h1>

<!-- Ligne ~714 : Votre email -->
<a href="mailto:votre.email@example.com">votre.email@example.com</a>

<!-- Ligne ~725 : Votre téléphone -->
<a href="tel:+33XXXXXXXXX">+33 X XX XX XX XX</a>

<!-- Ligne ~735 : Votre localisation -->
<span>Votre Ville, Pays</span>
```

### 2. Ajouter votre photo

Remplacez `/assets/images/profile.jpg` par votre vraie photo (400x400px recommandé)

### 3. Ajouter votre CV

Placez votre CV PDF dans `/assets/cv/SANOGO_CV.pdf`

### 4. Tester localement

```bash
# Option 1 : Double-cliquez sur index.html

# Option 2 : Serveur local Python
python -m http.server 8000

# Option 3 : VS Code Live Server
# Clic droit sur index.html > Open with Live Server
```

### 5. Déployer sur GitHub Pages

```bash
# Si pas encore fait
git add .
git commit -m "Portfolio personnalisé"
git push

# Ensuite sur GitHub :
# Settings > Pages > Source: main branch > Save
```

Votre site sera en ligne à : `https://VOTRE-USERNAME.github.io/PortfolioDevSOB/`

---

## 📝 Modifications avancées

### Changer les couleurs

Fichier : `css/styles.css` (lignes 8-20)

```css
:root {
    --primary-color: #06b6d4;        /* Votre couleur principale */
    --secondary-color: #334155;      /* Votre couleur secondaire */
}
```

### Ajouter un projet

Fichier : `index.html` (section PROJECTS, ligne ~380)

Copiez-collez ce bloc et modifiez :

```html
<article class="project__card" data-category="web">
    <div class="project__img">
        <img src="assets/images/mon-projet.jpg" alt="Mon Projet">
        <div class="project__overlay">
            <a href="https://lien-vers-projet.com" class="project__button">
                <!-- Icône -->
            </a>
        </div>
    </div>
    <div class="project__content">
        <h3 class="project__title">Nom de mon projet</h3>
        <p class="project__description">
            Description de mon projet...
        </p>
        <div class="project__technologies">
            <span class="project__tech">React</span>
            <span class="project__tech">Node.js</span>
        </div>
    </div>
</article>
```

### Modifier les compétences

Fichier : `index.html` (section SKILLS, ligne ~310)

Pour changer le niveau (65%, 70%, 75%, 80%, 85%) :

```html
<div class="skill__bar">
    <span class="skill__percentage skill__percentage--85"></span>
</div>
```

---

## 🎨 Deux palettes de couleurs disponibles

### Palette 1 : Professionnelle (Cyan - Par défaut)
- Couleur primaire : `#06b6d4` (Cyan)
- Couleur secondaire : `#334155` (Bleu anthracite)

### Palette 2 : Alternative (Verte sobre)
Pour activer, ajoutez `class="alt-theme"` au `<body>` :
```html
<body class="alt-theme">
```

Ou utilisez le code Konami : ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA

---

## ✅ Checklist avant déploiement

- [ ] Nom complet modifié
- [ ] Email modifié
- [ ] Téléphone modifié
- [ ] Localisation modifiée
- [ ] Photo de profil ajoutée
- [ ] CV PDF ajouté
- [ ] Liens réseaux sociaux mis à jour
- [ ] Projets personnalisés
- [ ] Compétences ajustées
- [ ] Formations complétées (établissements, dates)
- [ ] Testé sur mobile et desktop
- [ ] Mode sombre testé

---

## 🆘 Problèmes courants

### Le site ne s'affiche pas
→ Vérifiez que tous les fichiers sont dans les bons dossiers
→ Ouvrez la console (F12) pour voir les erreurs

### Les images ne s'affichent pas
→ Vérifiez les chemins dans `index.html`
→ Vérifiez que les images existent

### Le formulaire ne fonctionne pas
→ L'email dans `js/main.js` ligne 220 doit être le vôtre

---

## 📚 Documentation complète

Pour plus de détails, consultez :
- `README.md` - Documentation complète
- `CONTENU.md` - Tout le contenu textuel en 2 versions

---

**Bon courage ! 🎉**

Pour toute question, consultez le README.md ou ouvrez une issue sur GitHub.

# 🚀 Guide de Démarrage Rapide

Bienvenue dans votre nouveau portfolio ! Ce guide va vous aider à personnaliser et lancer votre site.

## 📋 Étape 1 : Installation

Ouvrez le terminal dans le dossier du projet et exécutez :

```bash
npm install
```

Cette commande installe toutes les dépendances nécessaires (React, React Router, etc.).

## 🎯 Étape 2 : Lancer le projet

Une fois l'installation terminée, lancez le serveur de développement :

```bash
npm run dev
```

Votre portfolio sera accessible à l'adresse : **http://localhost:5173**

## ✏️ Étape 3 : Personnalisation

### 1. Informations Personnelles

#### **Page d'Accueil** (`src/pages/Home.jsx`)
- Ligne 12-13 : Remplacez "Votre Nom" par votre nom
- Ligne 15 : Modifiez votre titre (ex: "Développeur Web Full Stack")
- Ligne 17-20 : Personnalisez votre description

#### **Footer** (`src/components/Footer.jsx`)
- Lignes 11-37 : Mettez à jour tous les liens de réseaux sociaux
- Remplacez `https://github.com/votreprofil` par votre profil GitHub
- Remplacez `https://linkedin.com/in/votreprofil` par votre profil LinkedIn
- Remplacez `votre.email@example.com` par votre email

### 2. Page À Propos (`src/pages/About.jsx`)

Personnalisez tout le contenu selon votre parcours :
- Votre formation
- Vos objectifs professionnels
- Vos intérêts
- Vos valeurs

### 3. Projets (`src/pages/Projects.jsx`)

Modifiez le tableau `projects` (lignes 5-50) pour ajouter vos propres projets :

```javascript
{
  id: 1,
  title: "Nom de votre projet",
  description: "Description du projet",
  technologies: ["React", "Node.js", "MongoDB"],
  image: "project1",
  github: "https://github.com/vous/votre-projet",
  demo: "https://votre-demo.com"
}
```

### 4. Compétences (`src/pages/Skills.jsx`)

Ajustez les compétences et leurs niveaux (lignes 13-42) :

```javascript
{ name: "React", icon: <FaReact />, level: 90 }
```

Modifiez le `level` (0-100) selon votre maîtrise de chaque technologie.

### 5. Contact (`src/pages/Contact.jsx`)

Mettez à jour vos informations de contact :
- Ligne 58 : Email
- Ligne 66 : Téléphone
- Ligne 74 : Localisation
- Lignes 81-95 : Liens réseaux sociaux
- Ligne 100 : Disponibilité pour stage

## 🎨 Étape 4 : Personnaliser les Couleurs

Éditez le fichier `src/index.css` (lignes 9-13) :

```css
:root {
  --primary-color: #6366f1;      /* Couleur principale */
  --secondary-color: #8b5cf6;    /* Couleur secondaire */
  --accent-color: #ec4899;       /* Couleur d'accent */
  /* ... */
}
```

Vous pouvez utiliser des outils comme [Coolors](https://coolors.co/) pour trouver de belles palettes de couleurs.

## 📸 Étape 5 : Ajouter Votre Photo

1. Placez votre photo dans le dossier `public/` (par exemple : `public/profile.jpg`)
2. Dans `src/pages/Home.jsx`, remplacez le placeholder (lignes 26-28) par :

```jsx
<div className="hero-image">
  <img src="/profile.jpg" alt="Votre Nom" className="profile-photo" />
</div>
```

## 🌐 Étape 6 : Déploiement Gratuit

### Option 1 : Netlify (Recommandé)

1. Créez un compte sur [Netlify](https://www.netlify.com)
2. Installez Netlify CLI : `npm install -g netlify-cli`
3. Construisez le projet : `npm run build`
4. Déployez : `netlify deploy --prod`

### Option 2 : Vercel

1. Créez un compte sur [Vercel](https://vercel.com)
2. Installez Vercel CLI : `npm install -g vercel`
3. Dans le terminal : `vercel`
4. Suivez les instructions

### Option 3 : GitHub Pages

1. Installez gh-pages : `npm install --save-dev gh-pages`
2. Ajoutez dans `package.json` :
```json
"homepage": "https://votre-username.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Déployez : `npm run deploy`

## 📝 Checklist de Personnalisation

- [ ] Installer les dépendances (`npm install`)
- [ ] Changer votre nom et titre
- [ ] Mettre à jour tous les liens de réseaux sociaux
- [ ] Remplacer l'email par le vôtre
- [ ] Ajouter vos vrais projets avec liens GitHub
- [ ] Ajuster les niveaux de compétences
- [ ] Personnaliser la page À Propos
- [ ] Mettre à jour les informations de contact
- [ ] Ajouter votre photo de profil
- [ ] Changer les couleurs (optionnel)
- [ ] Tester sur mobile et desktop
- [ ] Déployer en ligne

## 🆘 Problèmes Courants

### Le site ne se lance pas
- Vérifiez que Node.js est installé : `node --version`
- Supprimez `node_modules` et `package-lock.json`, puis réinstallez : `npm install`

### Les icônes ne s'affichent pas
- Assurez-vous que `react-icons` est installé : `npm install react-icons`

### Erreur de build
- Vérifiez qu'il n'y a pas d'erreurs de syntaxe dans vos modifications
- Consultez la console pour voir le message d'erreur exact

## 💡 Conseils

1. **Testez régulièrement** : Après chaque modification importante, vérifiez que tout fonctionne
2. **Utilisez Git** : Versionnez votre code avec Git pour ne pas perdre votre travail
3. **Responsive** : Testez sur différentes tailles d'écran (mobile, tablette, desktop)
4. **Performance** : Optimisez vos images avant de les ajouter
5. **Contenu** : Soyez authentique et professionnel dans vos descriptions

## 🎓 Ressources Utiles

- [Documentation React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [CSS Variables](https://developer.mozilla.org/fr/docs/Web/CSS/Using_CSS_custom_properties)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)

## 🚀 Prochaines Étapes

Une fois votre portfolio en ligne :
1. Partagez-le sur LinkedIn
2. Ajoutez le lien dans votre CV
3. Mentionnez-le dans vos candidatures
4. Mettez-le à jour régulièrement avec vos nouveaux projets

---

Bon courage pour votre recherche de stage ! 💪


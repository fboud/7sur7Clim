Clim Guadeloupe — Site vitrine (HTML/CSS/JS)

Un site moderne et responsive pour une entreprise de climatisation en Guadeloupe: installation, entretien, maintenance et dépannage.

Démarrage
- Ouvrez `index.html` dans votre navigateur (double-clic) — aucun serveur requis.
- Les styles et scripts sont dans `styles.css` et `script.js`.

Personnalisation
- Nom / coordonnées: remplacez les placeholders (téléphone, email, adresse) dans `index.html`.
- Couleurs / thème: ajustez les variables CSS dans `styles.css` (section `:root`).
- Images: les images utilisent Unsplash (CDN). Remplacez-les par vos photos si souhaité.
- Sections: modifiez les contenus des sections (services, réalisations, avis, FAQ, à propos).

Formulaire de contact
- Par défaut, le formulaire ouvre votre client mail (fallback `mailto:`).
- Pour des envois directs, créez un formulaire Formspree et ajoutez son endpoint:
  - Remplacez l’attribut `data-formspree` du formulaire: `<form id="contactForm" data-formspree="https://formspree.io/f/xxxxxxxx">`.
  - Le script utilisera `fetch` vers Formspree et affichera un message de confirmation.

SEO et données structurées
- Meta description, Open Graph, et JSON-LD (`HVACBusiness`) sont inclus dans le `<head>`.
- Remplacez `votre-domaine-guadeloupe.example` par votre domaine réel.

Déploiement
- Hébergement statique recommandé: GitHub Pages, Netlify, Vercel, OVH, ou votre hébergeur.
- Placez tous les fichiers tels quels; l’entrée est `index.html`.

Licence
Usage libre pour votre entreprise. Aucune attribution requise pour le template (les images Unsplash ont leurs propres licences).




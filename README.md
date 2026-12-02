# Portfolio Roblox — Nyra (`@le_r951g`)

Portfolio Dark Gaming / Néon moderne pensé pour mettre en valeur ta double spécialité **Scripter Luau** & **Builder / Map Designer** sur Roblox Studio.

## Structure du projet

- `index.html` — Structure complète du site (Hero, Spécialités, Projets, Luau Lab, Tarifs, Générateur de Brief Discord)
- `styles.css` — Design Dark Gaming Néon, glassmorphism, animations et responsive mobile/desktop
- `data.js` — **Fichier principal à éditer** : ton profil, statut des commissions, tes projets, extraits Luau et tarifs
- `script.js` — Filtres de projets, modale de détails, coloration syntaxique Luau, switch FR/EN et Robux/EUR
- `assets/` — Images de tes maps et systèmes (formats `.jpg`, `.png`, `.webp`)

## Personnaliser rapidement

1. Ouvre `data.js`.
2. Remplace `robloxProfileUrl` par le lien exact de ton profil Roblox (`https://www.roblox.com/users/TON_ID/profile`).
3. Change `commissionStatus` entre `"open"`, `"limited"` ou `"closed"` selon ta disponibilité.
4. Remplace les projets d'exemple dans `projects` par tes propres créations et mets tes captures d'écran Roblox Studio dans le dossier `assets/`.
5. Ajuste tes tarifs dans `pricing` et tes propres extraits de code dans `luauSnippets`.

## Mettre le site en ligne gratuitement

- **Netlify Drop** : glisse-dépose simplement ce dossier sur [app.netlify.com/drop](https://app.netlify.com/drop) — ton lien est prêt en 10 secondes.
- **GitHub Pages** : pousse ce dossier dans un dépôt GitHub puis active *Settings → Pages → Deploy from branch (`main`)*.

# Site DECLIC — React + Vite

Refonte en React du site Wix https://www.declicsud.org.

## Lancer le site

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans dist/
```

## Où modifier quoi

Tout le contenu est dans `src/data/` — pas besoin de toucher aux composants :

| Fichier | Contenu |
|---|---|
| `src/data/site.ts` | Coordonnées, slogan, textes « Qui est DECLIC », services, valeurs, partenaires et logos, résultats majeurs, chiffres clés, réseaux sociaux, lien NOKEN des boutons « Rejoignez-nous » (`joinUrl`) |
| `src/data/team.ts` | Membres de l'équipe (tous défilent sur l'accueil) |
| `src/data/projects.ts` | Projets, du plus récent au plus ancien (tous affichés sur l'accueil) |
| `src/data/events.ts` | Événements. Le statut À venir / En cours / Passés est calculé automatiquement à partir de la date |

Styles : `src/styles/global.css` (couleurs de la charte en haut du fichier).

## Pages

| URL | Page |
|---|---|
| `/` | Accueil |
| `/equipe` | Équipe |
| `/projets` | Projets |
| `/evenements` et `/evenements/:slug` | Événements |
| `/contact` | Contact |

Les anciennes URL Wix (`/team`, `/donate`, `/copy-of-our-projects-item`) redirigent vers les bonnes pages.

## Images

Par défaut les images sont chargées depuis le CDN de Wix. Pour les rapatrier dans le projet :

```bash
npm run media
```

Le script télécharge tout dans `public/media/` et active `VITE_LOCAL_MEDIA=true` dans `.env.local`.
Pour ajouter une nouvelle photo : dépose-la dans `public/media/` et mets son chemin (`/media/ma-photo.jpg`) dans le fichier de données.

## Formulaire de contact

Sans configuration, le formulaire ouvre la messagerie du visiteur avec un e-mail pré-rempli vers declicsud@gmail.com.
Pour recevoir les messages directement : crée un formulaire gratuit sur https://formspree.io et ajoute dans `.env.local` :

```
VITE_FORMSPREE_ID=xxxxxxx
```

## Mise en ligne

Le site est 100 % statique : Netlify, Vercel ou Cloudflare Pages fonctionnent directement (`npm run build`, dossier `dist`).
Pense à activer la redirection SPA (toutes les URL → `index.html`) :
- Netlify : fichier `public/_redirects` déjà fourni
- Vercel : `vercel.json` déjà fourni
"# declic_about_page" 

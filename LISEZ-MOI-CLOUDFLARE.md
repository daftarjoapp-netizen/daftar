# Daftar sur Cloudflare Workers + Supabase

Contenu :
- `site/` : l'application (identique à la version Netlify, sauf 2 petites corrections dans `app.js`) ;
- `worker/index.js` : remplace ce que Netlify faisait en coulisses (aperçu des liens de boutique sur
  WhatsApp/Facebook, sitemap Google servi par Supabase, liens `/nom-boutique/`) ;
- `wrangler.jsonc` : configuration Cloudflare.

La base de données, les comptes et les fonctions (paiement, sitemap…) restent sur **Supabase** : rien ne change.

## 1. GitHub
Nouveau dépôt privé `daftar` → « uploading an existing file » → glissez le CONTENU de ce dossier
(`site`, `worker`, `wrangler.jsonc`, ce fichier) → Commit changes.

## 2. Cloudflare
Workers & Pages → Create → Import a repository → `daftar`
- Project name : `daftar`
- Build command : (vide)
- Deploy command : `npx wrangler deploy`
- Preview builds : désactivé

Aucune variable à saisir : l'adresse Supabase et la clé publique sont dans `site/config.js`.

## 3. Supabase → Authentication → URL Configuration
- Site URL : la nouvelle adresse (`https://daftar.<compte>.workers.dev` ou votre domaine) ;
- Redirect URLs : ajoutez `https://<nouvelle adresse>/**`.

## 4. Ancienne adresse Netlify → redirection (liens déjà partagés)
Remplacez le site Netlify par un seul fichier `_redirects` contenant :

    /*  https://<nouvelle adresse>/:splat  301!

Les liens `daftar-jo.netlify.app/nom-boutique` envoient alors vers la nouvelle adresse.

## Domaine personnel plus tard
Si Daftar a son propre domaine (ex. daftar.jo), ajoutez dans `site/config.js` :
`MAIN_HOST: "daftar.jo",` — sinon l'application croirait être sur le domaine d'une vendeuse.

## Application Android (plus tard)
`site/.well-known/assetlinks.json` est encore un modèle (empreinte à coller). Si vous publiez l'app
Android, créez-la avec la nouvelle adresse.

# Colombe Blanche Services SARL — site officiel

Site vitrine de **Colombe Blanche Services SARL**, entreprise multisectorielle de la République Démocratique du Congo : génie civil, transport, vente et services, commerce général, import-export.

- Domaine : https://colombeblancheservices.tech
- Contact : contact@colombeblancheservices.tech

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page d’entrée |
| `app.js` | Pages, navigation, formulaire de devis WhatsApp, espace administration (généré) |
| `content.js` | Textes détaillés des cinq divisions |
| `styles.css` | Mise en forme |
| `img/` | Photos et logos issus de la présentation de l’entreprise |
| `source/` | Sources de `app.js` et `index.html` (`python3 source/build.py` pour régénérer) |
| `CNAME` | Domaine personnalisé pour GitHub Pages |

Site statique : aucun serveur nécessaire. Les pages sont adressées par `#` (ex. `#transport`, `#metier-genie-civil`, `#contact`).

## Mise en ligne (GitHub Pages + domaine Hostinger)

1. GitHub → Settings → Pages → Source : branche `main`, dossier `/ (root)`. Domaine personnalisé : `colombeblancheservices.tech`.
2. Hostinger → Domaines → colombeblancheservices.tech → DNS :
   - 4 enregistrements **A** pour `@` : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 enregistrement **CNAME** pour `www` → `mokeedev24-ui.github.io`
   - supprimer les anciens enregistrements A/CNAME de `@` et `www` (parking Hostinger).
3. Une fois le DNS propagé, cocher **Enforce HTTPS** dans GitHub Pages.

## Espace administration

L’espace administration (gestion des images, publicités, offres d’emploi, organigramme) fonctionne dans la version hébergée sur Claude. Sur ce site statique, il reste masqué : les modifications de contenu se font dans les fichiers puis sont renvoyées sur GitHub.

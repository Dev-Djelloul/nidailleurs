# NidAtlas

NidAtlas est un tableau de bord privé, en français, pour organiser une recherche de logement en France, en Europe et en Asie du Sud-Est.

## Lancer le site en local

Depuis la racine du dépôt, démarre un serveur HTTP :

```sh
python3 -m http.server 4173 --directory public
```

Puis ouvre `http://localhost:4173`.

## Fonctionnalités actuelles

- Globe 3D interactif avec frontières des pays, raccourcis régionaux et marqueurs de logements.
- Ajout manuel d’une annonce à partir de son titre et de son adresse complète ; l’adresse est géolocalisée à la demande par le service Nominatim d’OpenStreetMap.
- Suivi du loyer, du lien de l’annonce, des notes, des favoris et du statut de candidature ou de visite.
- Recherche et filtres dans la liste personnelle, avec export d’une copie JSON.
- Les données sont enregistrées dans le stockage local de ce navigateur. Elles ne sont pas synchronisées avec un serveur et peuvent être perdues si le stockage du navigateur est effacé ; pense à exporter une sauvegarde.

Le globe et les frontières sont chargés depuis des CDN publics. La recherche d’adresse transmet à Nominatim l’adresse saisie. L’application n’extrait pas les annonces des portails et n’est connectée à aucune API d’annonces.

## Déploiement Cloudflare

Le site est servi par **Cloudflare Workers Static Assets**. Une fois Wrangler installé et authentifié sur le compte Cloudflare qui gère le domaine, exécute :

```sh
npm run deploy
```

La configuration Wrangler associe le Worker au sous-domaine `nidatlas.digitalblueskye.com`. Lors du déploiement, Cloudflare crée l’enregistrement DNS et le certificat TLS nécessaires. Aucune base de données ni commande de compilation n’est requise : le contenu du dossier `public/` est publié tel quel.

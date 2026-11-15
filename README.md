# Nid’Ailleurs

Nid’Ailleurs est un tableau de bord privé, en français, pour organiser une recherche de logement en France, en Europe et en Asie du Sud-Est.

## Lancer le site en local

Pour un aperçu statique simple, depuis la racine du dépôt, démarre un serveur HTTP :

```sh
python3 -m http.server 4173 --directory public
```

Puis ouvre `http://127.0.0.1:4173/#`.

Pour tester aussi les routes de compte et la base D1 locale, applique la migration locale puis lance le Worker sur le port de l’aperçu :

```sh
npm run db:migrate:local
npm run dev -- --port 4173
```

## Fonctionnalités actuelles

- Globe 3D, cartes en relief horizontale/inclinée et plan de rues OpenStreetMap avec contours, raccourcis régionaux, marqueurs et zoom au niveau des rues.
- Aperçu des logements au survol des repères sur les trois modes de carte ; un clic ouvre leur fiche.
- Ajout manuel d’une annonce avec suggestions de lieux à choisir pour confirmer précisément le repère, grâce à Nominatim d’OpenStreetMap.
- Suivi du loyer, du lien de l’annonce, des notes, des favoris et du statut de candidature ou de visite.
- Horloges mondiales personnalisables sous la navigation, avec suggestions de villes et de pays, météo actuelle et lien vers les prévisions Web sur sept jours; le résumé des logements, candidatures, visites et de la date cible apparaît sous le globe.
- Galerie de photos par logement : ajout par lien ou fichiers locaux, aperçu sans recadrage au survol, ouverture en grand au clic avec navigation par chevrons et suppression individuelle, sans photo principale.
- Recherche et filtres dans la liste personnelle, avec export d’une copie JSON.
- Calendrier personnel avec compte à rebours, date cible modifiable, frise des seules étapes, visites et relances réellement ajoutées, et association aux logements. Les longues listes d’étapes et de préparatifs peuvent être dépliées ou repliées.
- Checklist de préparation avec progression, export `.ics` détaillé pour Calendrier sur Mac ou Google Agenda, et carte PNG partageable regroupant étapes, préparatifs et aperçu d’une annonce. WhatsApp et Facebook s’ouvrent directement avec le texte ; l’image téléchargée est à joindre à la conversation ou publication. Le bouton de partage général peut transmettre l’image via la feuille de partage des appareils compatibles.
- Répertoire « Mes ressources » avec plateformes généralistes et spécialisées de location/colocation en France et à l’international, aides au dossier et pense-bête local pour suivre les alertes créées sur chaque site. La bannière de voyage réunit trois conseils repliables sur le budget, la colocation et les conditions du séjour, ainsi qu’un explorateur de 66 repères recherchables par pays en Europe et en Asie; il renvoie aux conseils officiels France Diplomatie et à des ressources touristiques pour la Chine, le Japon, la Mongolie et l’Inde. Les cartes de destination conservent leurs photos d’inspiration et liens touristiques officiels.
- Textes secondaires agrandis dans les listes, formulaires, repères et notices pour améliorer la lisibilité sur l’ensemble du tableau de bord.
- Compte à rebours recalculé avec l’heure locale de l’appareil jusqu’au début de la date cible, navigation fixe et bouton de retour en haut.
- Thème nuit violet ou clair, avec préférence mémorisée dans le navigateur.
- Espace personnel avec avatar, coordonnées facultatives et modèles de messages préremplis à copier puis relire pour chaque annonce.
- Pièce d’identité conservée séparément dans IndexedDB, chiffrée localement avec un mot de passe non enregistré ; elle n’est ni exportée ni envoyée automatiquement.
- Création de compte facultative, connexion et récupération du mot de passe avec un code de secours affiché une seule fois.
- Synchronisation du carnet de logements, du calendrier, du profil, des ressources suivies et des préférences dans la base Cloudflare D1 du compte. La pièce d’identité chiffrée reste sur l’appareil et n’est jamais incluse dans cette synchronisation.
- Espace « Mon compte » unifié : profil et avatar d’un côté, sécurité de l’autre, avec changement de mot de passe, renouvellement du code de secours, révocation de sessions et suppression du compte.
- Liste de préparation du déménagement personnalisable et six ambiances typographiques, réglables depuis le menu de navigation.
- Sans compte, les données restent dans le stockage local de ce navigateur et ne sont pas synchronisées. Avec un compte, le carnet synchronisé est conservé dans D1 et peut être retrouvé après connexion sur un autre appareil. Dans les deux cas, pense à exporter une copie de tes logements ; le document d’identité chiffré n’est pas inclus.

La création de comptes n’est activée que lorsque la base D1 et la vérification Cloudflare Turnstile sont configurées. L’adresse e-mail sert d’identifiant, mais n’est pas vérifiée par e-mail ; la récupération passe par le code de secours.

La date initiale du calendrier, le 1er avril 2027, est un repère personnel inspiré de la fin usuelle de la trêve hivernale en France. Elle peut être modifiée et ne constitue pas une échéance applicable aux autres pays. Le calendrier ne déclenche pas de notifications.

Le globe et les frontières sont chargés depuis des CDN publics. Les photos d’inspiration des destinations proviennent du CDN Unsplash et sont utilisées selon sa licence. La recherche de lieu transmet à Nominatim les termes saisis et n’enregistre un emplacement qu’après sélection d’un résultat. L’application n’extrait pas les annonces des portails, ne lit pas les newsletters et n’est connectée à aucune API d’annonces ; les alertes cochées dans « Mes ressources » sont un pense-bête manuel. Les conditions d’âge, tarifs et critères d’admission des partenaires peuvent changer : vérifie-les directement avant de t’inscrire ou de payer. Les détails de stockage et les crédits sont également accessibles dans le pied de page du site.

## Déploiement Cloudflare

Le site est servi par **Cloudflare Workers Static Assets**. Une fois Wrangler installé et authentifié sur le compte Cloudflare qui gère le domaine, applique d’abord le schéma D1 distant, configure les valeurs Turnstile du Worker (`TURNSTILE_SITEKEY`, `TURNSTILE_SECRET` et `TURNSTILE_HOSTNAMES`, ce dernier limité au domaine de production), puis exécute :

```sh
npm run db:migrate:remote
npm run deploy
```

`TURNSTILE_SECRET` doit être ajouté comme secret Worker avec Wrangler, jamais dans le dépôt. La configuration Wrangler associe déjà le Worker au domaine `nidailleurs.digitalblueskye.com` et relie la base D1 `nidailleurs-accounts`. Le schéma distant n’est pas appliqué automatiquement par le déploiement. Le contenu du dossier `public/` est publié tel quel, sans commande de compilation.

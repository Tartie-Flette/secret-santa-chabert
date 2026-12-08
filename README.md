# 🎄 Secret Santa — Les Bédoules

Site web statique (HTML / CSS / JS Vanilla) conçu pour être hébergé gratuitement sur **GitHub Pages** et partagé en un clic sur **WhatsApp**.

Chaque membre de la famille peut consulter les envies, tailles et anecdotes de la personne tirée au sort, et mettre à jour son propre profil via un **Google Form** relié à un **Google Sheet**.

---

## 1. Déployer gratuitement sur GitHub Pages

1. Créez un nouveau dépôt sur GitHub (par exemple `secret-santa-chabert`).
2. Déposez tous les fichiers du projet à la racine du dépôt (`index.html`, `style.css`, `app.js`, `README.md`, `.nojekyll` et le dossier `images/`).
3. Dans le dépôt GitHub, allez dans **Settings → Pages**.
4. Sous **Build and deployment → Source**, choisissez **Deploy from a branch**, sélectionnez la branche **`main`** et le dossier **`/ (root)`**, puis cliquez sur **Save**.
5. Après 1 à 2 minutes, votre site est en ligne à l'adresse :  
   `https://<votre-pseudo>.github.io/<nom-du-depot>/`  
   Il ne reste plus qu'à partager ce lien sur le groupe WhatsApp de la famille !

---

## 2. Créer le Google Form + Sheet automatiquement (recommandé, 2 minutes)

Un script tout prêt est fourni dans [`google-apps-script/creer-formulaire.gs`](google-apps-script/creer-formulaire.gs) pour générer le Google Form idéal, le Google Sheet associé, le partage en lecture seule et les identifiants de pré-remplissage :

1. Ouvrez [script.google.com](https://script.google.com) et cliquez sur **Nouveau projet**.
2. Supprimez le contenu par défaut et collez tout le contenu de `google-apps-script/creer-formulaire.gs`.
3. Enregistrez (**Ctrl+S**), vérifiez que la fonction **`creerFormulaireSecretSanta`** est sélectionnée en haut, puis cliquez sur **Exécuter**.
4. Autorisez le script sur votre compte Google *(si un écran « Google n'a pas validé cette application » s'affiche, cliquez sur **Paramètres avancés → Accéder à …** : c'est tout à fait normal car c'est votre propre script privé)*.
5. Dans le **Journal d'exécution** en bas, copiez le bloc affiché entre les lignes `====` et remplacez les 3 constantes (`GOOGLE_SHEET_CSV_URL`, `GOOGLE_FORM_URL`, `GOOGLE_FORM_ENTRIES`) tout en haut de `app.js`.
6. Commitez et poussez (`git push`) sur GitHub.

### Comment ça marche une fois relié
- **Dernière réponse gagnante :** si quelqu'un remplit plusieurs fois le formulaire, seule sa dernière soumission est conservée.
- **Rafraîchissement :** les données sont visibles en **~1 minute** avec l'URL du script (ou ~5 minutes avec « Publier sur le web »).
- **Cache instantané :** un cache local (`localStorage`) affiche immédiatement les dernières fiches connues pendant que le site vérifie les nouveautés en arrière-plan.
- **Fiche pré-remplie :** le bouton **« Modifier ma liste d'envies / mon profil »** demande d'abord *« Qui es-tu ? »* puis ouvre le Google Form déjà pré-rempli avec la fiche actuelle de la personne.
- **Liens cliquables :** toute URL (`https://…`) ajoutée dans une liste d'envies devient automatiquement un lien cliquable dans la fenêtre de détail.

> **Confidentialité :** le Google Sheet des réponses est accessible en lecture seule à toute personne disposant du lien. N'y mettez aucune information sensible (ni le nom du donneur !).

---

## 3. Méthode manuelle (alternative)

Si vous préférez créer le formulaire et le tableau à la main sans script :

1. Créez un Google Form avec exactement ces questions :
   - **`Prénom`** *(Obligatoire)* — **Liste déroulante** avec exactement : `Gabriel C`, `Gilles`, `Sandy`, `Valérie`, `Gilbert`, `Laurent Castelbou`
   - **`Anecdote`** — **Paragraphe**
   - **`Liste d'envies`** *(Obligatoire)* — **Paragraphe** *(indiquez : « Une envie par ligne »)*
   - **`Tailles`** — **Réponse courte** *(ex. `Pull : M · Pointure : 43`)*
   - **`Allergies / à éviter`** — **Réponse courte** *(optionnel)*
   - **`Photo (lien)`** — **Réponse courte** *(optionnel)*
2. Dans l'onglet **Réponses** du formulaire, cliquez sur **Lier à Sheets**.
3. Ouvrez le Google Sheet puis allez dans **Fichier → Partager → Publier sur le web**, sélectionnez l'onglet des réponses (ex. *Réponses au formulaire 1*), choisissez **Valeurs séparées par des virgules (.csv)** et cliquez sur **Publier**.
4. Collez l'URL CSV dans `GOOGLE_SHEET_CSV_URL` et le lien **Envoyer → Lien** du formulaire dans `GOOGLE_FORM_URL` tout en haut de `app.js`.
5. Laissez `GOOGLE_FORM_ENTRIES` vide (le formulaire s'ouvrira simplement vierge), ou récupérez les identifiants `entry.…` via le menu **⋮ → Obtenir le lien prérempli** de Google Forms.

---

## 4. Remplacer les photos de profil

Le dossier `images/` contient des avatars temporaires avec les initiales de chacun :
- `images/gabriel.jpg`
- `images/gilles.jpg`
- `images/sandy.jpg`
- `images/valerie.jpg`
- `images/gilbert.jpg`
- `images/laurent.jpg`

Pour afficher vos vraies photos, remplacez simplement ces fichiers en conservant **exactement les mêmes noms** (des photos carrées donnent le meilleur rendu).

---

## 5. Tester en local

Vous pouvez ouvrir `index.html` directement dans votre navigateur, ou lancer un petit serveur local depuis le dossier du projet :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000` dans votre navigateur.

---

## 6. Photos du carrousel

Les photos d'ambiance du carrousel plein écran se trouvent dans le dossier `images/carousel/`.

- Ajoutez vos photos au format **paysage** (idéalement environ **1920 px** de large et **moins de 300 Ko** chacune — vous pouvez les compresser gratuitement sur `squoosh.app`).
- Vous pouvez soit **remplacer** `photo1.jpg`, `photo2.jpg` et `photo3.jpg` en gardant les mêmes noms, soit ajouter/supprimer des fichiers dans `images/carousel/` puis mettre à jour la liste `CAROUSEL_PHOTOS` tout en haut de `app.js`.

---

## 7. Tirage au sort secret par code PIN (`SECRET_DRAW`)

1. Ouvrez [`outils/generateur-tirage.html`](outils/generateur-tirage.html) dans votre navigateur.
2. Cochez les exclusions souhaitées (ex. Sandy ↔ Laurent Castelbou, Valérie ↔ Gilbert), puis cliquez sur **✨ Lancer le tirage chiffré**.
3. Copiez le bloc `const SECRET_DRAW = { ... };` généré et collez-le dans `app.js` à la place de `const SECRET_DRAW = {};`.
4. Envoyez à chaque membre de la famille son **code PIN** via les boutons WhatsApp (sans jamais voir qui tire qui !).

---

## 8. Synchroniser le compteur collectif « Cadeau acheté » (optionnel)

Sans configuration supplémentaire, chaque personne peut déjà cocher **« Cadeau acheté ! »** sur son propre appareil (`localStorage`).

Pour que toute la famille voie le **compteur collectif anonyme** (`X / 6 achetés`) en temps réel :
1. Ouvrez votre projet dans [script.google.com](https://script.google.com) et vérifiez qu'il contient bien la dernière version de `google-apps-script/creer-formulaire.gs` (avec la fonction `doGet`).
2. Cliquez sur **Déployer → Nouveau déploiement → Type : Application Web**.
   - **Exécuter en tant que :** *Moi*
   - **Qui a accès :** *Tout le monde*
3. Copiez l'URL `/exec` obtenue et collez-la dans `GIFT_TRACKER_URL` tout en haut de `app.js`, puis poussez sur GitHub (`git push`).

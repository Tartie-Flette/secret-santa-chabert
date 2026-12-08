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

## 2. Créer le Google Form (pour que chacun modifie son profil)

Créez un nouveau Google Form et ajoutez exactement ces questions :

1. **`Prénom`** *(Obligatoire)* — Type **Liste déroulante** avec exactement ces 6 choix :
   - `Gabriel C`
   - `Gilles`
   - `Sandy`
   - `Valérie`
   - `Gilbert`
   - `Laurent Castelbou`
2. **`Anecdote`** — Type **Paragraphe** *(courte description ou anecdote amusante)*
3. **`Liste d'envies`** — Type **Paragraphe** *(indiquez en description : « Une envie par ligne »)*
4. **`Tailles`** — Type **Réponse courte** *(ex. `Pull : M · Pointure : 43`)*
5. **`Allergies / à éviter`** — Type **Réponse courte** *(optionnel)*
6. **`Photo (lien)`** — Type **Réponse courte** *(optionnel — lien d'image ou lien de partage Google Drive)*

> **Note :** Google Forms ajoute automatiquement une colonne **`Horodateur`** en première colonne. Si quelqu'un remplit le formulaire plusieurs fois, **seule sa dernière réponse soumise est conservée** par le site.

Cliquez sur **Envoyer → onglet Lien (🔗)**, copiez l'URL du formulaire et collez-la dans la variable `GOOGLE_FORM_URL` tout en haut de `app.js`.

---

## 3. Lier et publier le Google Sheet en CSV

1. Dans votre Google Form, allez dans l'onglet **Réponses** puis cliquez sur **Lier à Sheets** (pour créer un Google Sheet relié).
2. Ouvrez ce Google Sheet, puis allez dans **Fichier → Partager → Publier sur le web**.
3. Dans la fenêtre qui s'ouvre :
   - Choisissez l'onglet contenant les réponses du formulaire (ex. *Réponses au formulaire 1*) au lieu de « Document entier ».
   - Remplacez « Page Web » par **Valeurs séparées par des virgules (.csv)**.
   - Cliquez sur **Publier**.
4. Copiez l'URL CSV générée et collez-la dans la variable `GOOGLE_SHEET_CSV_URL` tout en haut de `app.js`.

> **Bon à savoir :** Google met parfois jusqu'à ~5 minutes à rafraîchir un Sheet publié en CSV après une nouvelle réponse.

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

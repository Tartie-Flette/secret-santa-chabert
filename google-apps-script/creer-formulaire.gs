/**
 * ============================================================================
 * SCRIPT DE CRÉATION AUTOMATIQUE — Secret Santa Les Bédoules
 * ============================================================================
 * Comment l'utiliser (2 minutes) :
 * 1. Allez sur https://script.google.com et cliquez sur « Nouveau projet ».
 * 2. Supprimez le contenu par défaut et collez tout ce fichier.
 * 3. Cliquez sur Enregistrer (Ctrl+S).
 * 4. Dans la barre du haut, vérifiez que « creerFormulaireSecretSanta » est
 *    sélectionné, puis cliquez sur « Exécuter ».
 * 5. Autorisez l'accès à votre compte Google (si un écran indique
 *    « Google n'a pas validé cette application », cliquez sur « Paramètres
 *    avancés » puis « Accéder à … » — c'est normal, c'est votre propre script).
 * 6. Ouvrez le « Journal d'exécution » en bas : copiez le bloc de configuration
 *    généré et collez-le tout en haut de votre fichier app.js.
 * ============================================================================
 */

const FAMILLE = [
  "Gabriel C",
  "Gilles",
  "Sandy",
  "Valérie",
  "Gilbert",
  "Laurent Castelbou"
];

function creerFormulaireSecretSanta() {
  const form = FormApp.create("🎄 Secret Santa — Les Bédoules : ma fiche");
  form
    .setDescription(
      "Remplis TA propre fiche : ton anecdote, ta liste d'envies, tes tailles. Tu peux revenir la modifier autant de fois que tu veux, c'est toujours ta dernière réponse qui s'affiche sur le site."
    )
    .setCollectEmail(false)
    .setAllowResponseEdits(false)
    .setShowLinkToRespondAgain(true)
    .setProgressBar(false)
    .setConfirmationMessage(
      "Merci ! 🎁 Ta fiche sera mise à jour sur le site d'ici une minute. Pour la modifier, il suffit de renvoyer le formulaire."
    );

  const qPrenom = form
    .addListItem()
    .setTitle("Prénom")
    .setHelpText("Choisis TON prénom : c'est ta propre fiche que tu remplis.")
    .setChoiceValues(FAMILLE)
    .setRequired(true);

  const qAnecdote = form
    .addParagraphTextItem()
    .setTitle("Anecdote")
    .setHelpText("Une petite description ou anecdote amusante sur toi (2-3 phrases).");

  const qEnvies = form
    .addParagraphTextItem()
    .setTitle("Liste d'envies")
    .setHelpText("Une envie par ligne. Tu peux coller des liens (Amazon, Fnac, Etsy…).")
    .setRequired(true);

  const qTailles = form
    .addTextItem()
    .setTitle("Tailles")
    .setHelpText("Ex. : Pull : M · Pantalon : 40 · Pointure : 43");

  const qAllergies = form
    .addTextItem()
    .setTitle("Allergies / à éviter")
    .setHelpText("Allergies, choses que tu n'aimes pas ou que tu as déjà…");

  const qPhoto = form
    .addTextItem()
    .setTitle("Photo (lien)")
    .setHelpText(
      "Optionnel : lien vers une photo (Google Drive partagé « Tous les utilisateurs disposant du lien », ou lien direct d'image)."
    );

  const ss = SpreadsheetApp.create("Secret Santa — Les Bédoules (réponses)");
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  SpreadsheetApp.flush();
  Utilities.sleep(3000);

  const classeur = SpreadsheetApp.openById(ss.getId());
  let feuille = classeur.getSheets().find((s) => s.getFormUrl());
  if (!feuille) {
    feuille = classeur.getSheets()[0];
  }

  classeur.getSheets().forEach((s) => {
    if (
      classeur.getSheets().length > 1 &&
      s.getSheetId() !== feuille.getSheetId() &&
      !s.getFormUrl() &&
      s.getLastRow() === 0
    ) {
      classeur.deleteSheet(s);
    }
  });

  let partageOk = true;
  try {
    DriveApp.getFileById(ss.getId()).setSharing(
      DriveApp.Access.ANYONE_WITH_LINK,
      DriveApp.Permission.VIEW
    );
  } catch (e) {
    partageOk = false;
  }

  const csvUrl =
    "https://docs.google.com/spreadsheets/d/" +
    ss.getId() +
    "/gviz/tq?tqx=out:csv&gid=" +
    feuille.getSheetId();

  // Récupérer les identifiants entry.XXXX via une URL pré-remplie
  const marqueurs = {
    anecdote: "__ANECDOTE__",
    wishlist: "__ENVIES__",
    sizes: "__TAILLES__",
    allergies: "__ALLERGIES__",
    photo: "__PHOTO__"
  };

  const prefill = form
    .createResponse()
    .withItemResponse(qPrenom.createResponse(FAMILLE[0]))
    .withItemResponse(qAnecdote.createResponse(marqueurs.anecdote))
    .withItemResponse(qEnvies.createResponse(marqueurs.wishlist))
    .withItemResponse(qTailles.createResponse(marqueurs.sizes))
    .withItemResponse(qAllergies.createResponse(marqueurs.allergies))
    .withItemResponse(qPhoto.createResponse(marqueurs.photo))
    .toPrefilledUrl();

  const entries = {
    name: "",
    anecdote: "",
    wishlist: "",
    sizes: "",
    allergies: "",
    photo: ""
  };

  const query = prefill.split("?")[1] || "";
  query.split("&").forEach((pair) => {
    const idx = pair.indexOf("=");
    if (idx === -1) return;
    const key = pair.slice(0, idx);
    const value = decodeURIComponent(pair.slice(idx + 1).replace(/\+/g, " "));
    if (!key.startsWith("entry.")) return;
    if (value === FAMILLE[0]) entries.name = key;
    Object.keys(marqueurs).forEach((k) => {
      if (value === marqueurs[k]) entries[k] = key;
    });
  });

  Logger.log(
    "\n========== À COLLER EN HAUT DE app.js (remplace les 3 constantes) ==========\n" +
      'const GOOGLE_SHEET_CSV_URL = "' +
      csvUrl +
      '";\n' +
      'const GOOGLE_FORM_URL = "' +
      form.getPublishedUrl() +
      '";\n' +
      "const GOOGLE_FORM_ENTRIES = " +
      JSON.stringify(entries, null, 2) +
      ";\n" +
      "============================================================================\n" +
      "✏️ Modifier le formulaire : " +
      form.getEditUrl() +
      "\n" +
      "📊 Google Sheet des réponses : " +
      ss.getUrl() +
      "\n" +
      (partageOk
        ? "✅ Sheet partagé en lecture seule (tous les utilisateurs disposant du lien)."
        : "⚠️ Partage automatique impossible : ouvrez le Sheet → Partager → « Tous les utilisateurs disposant du lien » → Lecteur.")
  );
}

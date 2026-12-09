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

const SUIVI_MEMBER_IDS = [
  "gabriel",
  "gilles",
  "sandy",
  "valerie",
  "gilbert",
  "laurent"
];

// Optionnel : ID du Google Sheet (laissé vide, il est détecté automatiquement)
const SUIVI_SHEET_ID = "";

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

  const ss = SpreadsheetApp.create("Secret Santa — Les Bédoules (réponses)");
  PropertiesService.getScriptProperties().setProperty("SHEET_ID", ss.getId());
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
    allergies: "__ALLERGIES__"
  };

  const prefill = form
    .createResponse()
    .withItemResponse(qPrenom.createResponse(FAMILLE[0]))
    .withItemResponse(qAnecdote.createResponse(marqueurs.anecdote))
    .withItemResponse(qEnvies.createResponse(marqueurs.wishlist))
    .withItemResponse(qTailles.createResponse(marqueurs.sizes))
    .withItemResponse(qAllergies.createResponse(marqueurs.allergies))
    .toPrefilledUrl();

  const entries = {
    name: "",
    anecdote: "",
    wishlist: "",
    sizes: "",
    allergies: ""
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

/* ============================================================================
 * APPLICATION WEB — COMPTEUR COLLECTIF ANONYME « CADEAU ACHETÉ »
 * ============================================================================
 * Pour activer le compteur synchronisé entre toute la famille :
 * 1. Dans script.google.com, cliquez sur « Déployer » → « Nouveau déploiement ».
 * 2. Type : « Application Web ».
 *    - Exécuter en tant que : « Moi »
 *    - Qui a accès : « Tout le monde »
 * 3. Copiez l'URL /exec générée dans GIFT_TRACKER_URL tout en haut de app.js.
 * (L'onglet Suivi_Cadeaux ne stocke JAMAIS à qui le cadeau est destiné.)
 * ============================================================================
 */

function getSuiviSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = (SUIVI_SHEET_ID || "").trim() || props.getProperty("SHEET_ID") || "";

  if (!id) {
    const files = DriveApp.getFilesByName("Secret Santa — Les Bédoules (réponses)");
    if (files.hasNext()) {
      id = files.next().getId();
      props.setProperty("SHEET_ID", id);
    }
  }
  if (!id) {
    throw new Error("Google Sheet introuvable. Renseignez SUIVI_SHEET_ID.");
  }
  return SpreadsheetApp.openById(id);
}

function getOrInitSuiviSheet_() {
  const ss = getSuiviSpreadsheet_();
  let sheet = ss.getSheetByName("Suivi_Cadeaux");
  if (!sheet) {
    sheet = ss.insertSheet("Suivi_Cadeaux");
    sheet.appendRow(["ID_donneur", "Achete", "Horodateur"]);
    SUIVI_MEMBER_IDS.forEach((id) => {
      sheet.appendRow([id, "NON", ""]);
    });
  }
  return sheet;
}

function readSuiviStatuses_(sheet) {
  const values = sheet.getDataRange().getValues();
  const statuses = {};
  SUIVI_MEMBER_IDS.forEach((id) => {
    statuses[id] = false;
  });

  for (let i = 1; i < values.length; i++) {
    const id = String(values[i][0] || "").trim().toLowerCase();
    const flag = String(values[i][1] || "").trim().toUpperCase();
    if (id && Object.prototype.hasOwnProperty.call(statuses, id)) {
      statuses[id] = flag === "OUI" || flag === "1" || flag === "TRUE";
    }
  }
  return statuses;
}

function getResponsesSheet_(ss) {
  const sheets = ss.getSheets();
  return (
    sheets.find((s) => s.getFormUrl()) ||
    sheets.find((s) => s.getName() !== "Suivi_Cadeaux") ||
    sheets[0]
  );
}

function doGet(e) {
  const params = (e && e.parameter) || {};
  const action = String(params.action || "status").toLowerCase();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    if (action === "saveprofile") {
      const ss = getSuiviSpreadsheet_();
      const respSheet = getResponsesSheet_(ss);
      const name = String(params.name || "").trim();
      const firstWord = name.split(/\s+/)[0].toLowerCase();
      const isValidMember =
        FAMILLE.indexOf(name) !== -1 ||
        SUIVI_MEMBER_IDS.indexOf(firstWord) !== -1 ||
        SUIVI_MEMBER_IDS.indexOf(name.toLowerCase()) !== -1;

      if (!isValidMember) {
        return ContentService.createTextOutput(
          JSON.stringify({ ok: false, saved: false, error: "Membre inconnu" })
        ).setMimeType(ContentService.MimeType.JSON);
      }

      const anecdote = String(params.anecdote || "").trim();
      const wishlist = String(params.wishlist || "").trim();
      const sizes = String(params.sizes || "").trim();
      const allergies = String(params.allergies || "").trim();

      respSheet.appendRow([new Date(), name, anecdote, wishlist, sizes, allergies]);
      SpreadsheetApp.flush();

      return ContentService.createTextOutput(
        JSON.stringify({ ok: true, saved: true })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = getOrInitSuiviSheet_();

    if (action === "set") {
      const giver = String(params.giver || "").trim().toLowerCase();
      const bought = params.bought === "1" || params.bought === "true";
      if (SUIVI_MEMBER_IDS.indexOf(giver) !== -1) {
        const values = sheet.getDataRange().getValues();
        let rowIndex = -1;
        for (let i = 1; i < values.length; i++) {
          if (String(values[i][0] || "").trim().toLowerCase() === giver) {
            rowIndex = i + 1;
            break;
          }
        }
        const now = new Date();
        if (rowIndex === -1) {
          sheet.appendRow([giver, bought ? "OUI" : "NON", now]);
        } else {
          sheet.getRange(rowIndex, 2, 1, 2).setValues([[bought ? "OUI" : "NON", now]]);
        }
        SpreadsheetApp.flush();
      }
    }

    const statuses = readSuiviStatuses_(sheet);
    const boughtCount = SUIVI_MEMBER_IDS.filter((id) => statuses[id]).length;

    return ContentService.createTextOutput(
      JSON.stringify({
        boughtCount: boughtCount,
        total: SUIVI_MEMBER_IDS.length,
        statuses: statuses
      })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

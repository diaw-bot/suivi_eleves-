
/* =====================================================
   CEM KEUR MADARO
   REFERENTIEL PEDAGOGIQUE OFFICIEL
   MATHEMATIQUES ET SVT — COLLEGE SENEGALAIS
   Classes : 6e, 5e, 4e, 3e
   Source de travail : synthèse NotebookLM
   ===================================================== */

const REFERENTIEL_PROGRAMMES = {
  version: "1.0",
  etablissement: "CEM Keur Madaro",
  pays: "Sénégal",

  matieres: {
    maths: {
      nom: "Mathématiques",
      classes: {
        "6e": [
          "Nombres décimaux arithmétiques",
          "Addition de décimaux",
          "Soustraction de décimaux",
          "Rangement des décimaux",
          "Multiplication de décimaux",
          "Division de décimaux",
          "Organisation d'un calcul",
          "Proportionnalité",
          "Décimaux relatifs",
          "Repérage",
          "Introduction à la géométrie",
          "Le cercle",
          "Droites perpendiculaires et parallèles",
          "Symétrie orthogonale",
          "Les angles",
          "Les polygones",
          "Les aires",
          "Géométrie dans l'espace",
          "Repérage sur la sphère"
        ],

        "5e": [
          "Décimaux relatifs",
          "Fractions et écritures fractionnaires",
          "Proportionnalité et pourcentages",
          "Équations et inéquations du premier degré",
          "Symétrie centrale",
          "Angles",
          "Triangles et médiatrices",
          "Le parallélogramme",
          "Quadrilatères particuliers",
          "Prisme droit et cylindre"
        ],

        "4e": [
          "Nombres rationnels",
          "Calcul algébrique",
          "Équations à une inconnue",
          "Inéquations à une inconnue",
          "Applications linéaires",
          "Statistique",
          "Distance et cercle",
          "Droite des milieux",
          "Droites remarquables",
          "Triangle rectangle",
          "Translations et vecteurs",
          "Projection orthogonale",
          "Rotations et polygones",
          "Géométrie dans l'espace"
        ],

        "3e": [
          "Nombres réels",
          "Calcul numérique et littéral",
          "Équations et inéquations du premier degré",
          "Équations et systèmes à deux inconnues",
          "Inéquations et systèmes à deux inconnues",
          "Applications affines",
          "Statistique",
          "Théorème de Thalès",
          "Trigonométrie",
          "Angles inscrits",
          "Vecteurs et repère",
          "Transformations du plan",
          "Géométrie dans l'espace"
        ]
      }
    },

    svt: {
      nom: "Sciences de la Vie et de la Terre",
      classes: {
        "6e": [
          "Découverte de l'environnement",
          "Relations dans l'environnement",
          "Paysages et roches"
        ],

        "5e": [
          "Environnement",
          "Alimentation et nutrition",
          "Reproduction",
          "Les sols"
        ],

        "4e": [
          "Nutrition et santé",
          "Tectonique des plaques",
          "Reproduction humaine"
        ],

        "3e": [
          "Immunologie et santé",
          "Système nerveux",
          "Géologie appliquée et histoire de la Terre"
        ]
      }
    }
  }
};

/* =====================================================
   FONCTIONS D'EXPLOITATION DU REFERENTIEL
   ===================================================== */

function obtenirMatieres() {
  return Object.keys(REFERENTIEL_PROGRAMMES.matieres);
}

function obtenirClasses(matiere) {
  return Object.keys(
    REFERENTIEL_PROGRAMMES.matieres[matiere]?.classes || {}
  );
}

function obtenirChapitres(matiere, classe) {
  return (
    REFERENTIEL_PROGRAMMES.matieres[matiere]
      ?.classes[classe] || []
  );
}

function rechercherChapitre(matiere, classe, recherche) {
  return obtenirChapitres(matiere, classe).filter(chapitre =>
    chapitre.toLowerCase().includes(recherche.toLowerCase())
  );
}

/* Export pour utilisation dans les autres fichiers JavaScript */
if (typeof window !== "undefined") {
  window.REFERENTIEL_PROGRAMMES = REFERENTIEL_PROGRAMMES;
  window.obtenirMatieres = obtenirMatieres;
  window.obtenirClasses = obtenirClasses;
  window.obtenirChapitres = obtenirChapitres;
  window.rechercherChapitre = rechercherChapitre;
}

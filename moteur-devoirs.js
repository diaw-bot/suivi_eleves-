
/* ============================================================
   CEM KEUR MADARO
   MOTEUR COMMUN DE CORRECTION DES DEVOIRS
   MATHEMATIQUES ET SVT — CLASSES 6e A 3e
   VERSION 2.1
   PROFESSEUR : MONSIEUR DIAW
   WHATSAPP : +221776849061
   ============================================================ */

(function (global) {
  "use strict";

  const CLE_HISTORIQUE = "CEM_KEUR_MADARO_HISTORIQUE";

  const MOTEUR = {

    version: "2.1",

    // NUMERO WHATSAPP DU PROFESSEUR
    numeroProfesseur: "221776849061",

    // --------------------------------------------------------
    // 1. NORMALISATION DES REPONSES
    // --------------------------------------------------------

    normaliser(reponse) {
      if (reponse === null || reponse === undefined) return "";

      if (Array.isArray(reponse)) {
        return reponse
          .map(x => this.normaliser(x))
          .sort();
      }

      return String(reponse)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    },

    // --------------------------------------------------------
    // 2. COMPARAISON DES REPONSES
    // --------------------------------------------------------

    estCorrecte(reponse, bonneReponse) {
      const a = this.normaliser(reponse);
      const b = this.normaliser(bonneReponse);

      if (Array.isArray(a) && Array.isArray(b)) {
        return JSON.stringify(a) === JSON.stringify(b);
      }

      return a === b;
    },

    // --------------------------------------------------------
    // 3. CORRECTION AUTOMATIQUE
    // --------------------------------------------------------

    corriger(questions, reponses) {
      if (!Array.isArray(questions)) {
        throw new Error("La liste des questions est invalide.");
      }

      reponses = reponses || {};

      let total = 0;
      let obtenu = 0;

      const details = questions.map((question, index) => {

        const points = Math.max(
          0,
          Number(question.points ?? 1)
        );

        const reponse = reponses[question.id];

        const attendues =
          question.answer;

        let correcte = false;

        // Plusieurs réponses acceptées possibles
        if (Array.isArray(question.acceptedAnswers)) {
          correcte = question.acceptedAnswers.some(
            proposition =>
              this.estCorrecte(reponse, proposition)
          );
        } else {
          correcte = this.estCorrecte(
            reponse,
            attendues
          );
        }

        const pointsObtenus = correcte ? points : 0;

        total += points;
        obtenu += pointsObtenus;

        return {
          id: question.id ?? index + 1,

          enonce:
            question.text ||
            question.question ||
            "Question",

          reponseDonnee:
            reponse === undefined ||
            reponse === null ||
            reponse === ""
              ? "Sans réponse"
              : reponse,

          bonneReponse:
            question.plainAnswer ??
            (Array.isArray(attendues)
              ? attendues.join(" / ")
              : attendues ?? "Non renseignée"),

          correcte: correcte,

          points: points,

          pointsObtenus: pointsObtenus,

          explication:
            question.explanation || "",

          objectif:
            question.objective || "Non précisé",

          chapitre:
            question.chapter || "Non précisé",

          remediation:
            question.remediation || ""
        };
      });

      return {
        obtenu: obtenu,

        total: total,

        pourcentage: total > 0
          ? Math.round(obtenu / total * 100)
          : 0,

        noteSur20: total > 0
          ? Math.round(obtenu / total * 2000) / 100
          : 0,

        details: details
      };
    },

    // --------------------------------------------------------
    // 4. APPRECIATION
    // --------------------------------------------------------

    appreciation(note, bareme = 20) {
      const n = Number(bareme) > 0
        ? Number(note) / Number(bareme) * 20
        : 0;

      if (n >= 18) return "Excellent travail";
      if (n >= 16) return "Très bon travail";
      if (n >= 14) return "Bon travail";
      if (n >= 12) return "Travail satisfaisant";
      if (n >= 10) return "Résultat acceptable";
      if (n >= 8) return "Résultat insuffisant";

      return "Des efforts importants sont nécessaires";
    },

    // --------------------------------------------------------
    // 5. ANALYSE DES ERREURS
    // --------------------------------------------------------

    analyserErreurs(resultat) {
      const erreurs = resultat.details.filter(
        d => !d.correcte
      );

      const groupes = {};

      erreurs.forEach(erreur => {
        const cle = erreur.objectif || "Non précisé";

        if (!groupes[cle]) {
          groupes[cle] = {
            objectif: cle,
            chapitre: erreur.chapitre,
            nombreErreurs: 0,
            questions: []
          };
        }

        groupes[cle].nombreErreurs++;

        groupes[cle].questions.push(erreur.id);
      });

      return {
        nombreErreurs: erreurs.length,

        nombreReussites:
          resultat.details.length - erreurs.length,

        tauxReussite: resultat.details.length
          ? Math.round(
              (resultat.details.length - erreurs.length) /
              resultat.details.length * 100
            )
          : 0,

        erreurs: erreurs,

        difficultes: Object.values(groupes)
      };
    },

    // --------------------------------------------------------
    // 6. REMEDIATIONS PEDAGOGIQUES
    // --------------------------------------------------------

    creerRemediations(resultat) {
      return resultat.details
        .filter(d => !d.correcte)
        .map(d => ({
          question: d.id,

          chapitre: d.chapitre,

          objectif: d.objectif,

          difficulte:
            "Objectif non maîtrisé ou maîtrise insuffisante.",

          conseil:
            d.remediation ||
            d.explication ||
            "Revoir la leçon, étudier un exemple corrigé et refaire un exercice d'application."
        }));
    },

    // --------------------------------------------------------
    // 7. CREATION DU COMPTE RENDU DETAILLE
    // --------------------------------------------------------

    creerRapport(eleve, resultat) {
      eleve = eleve || {};

      const analyse = this.analyserErreurs(resultat);

      const remediations =
        this.creerRemediations(resultat);

      const lignes = [];

      lignes.push("CEM KEUR MADARO");
      lignes.push("IA THIES - IEF THIES DEPARTEMENT");
      lignes.push("COMPTE RENDU DETAILLE DE DEVOIR");
      lignes.push("====================================");

      lignes.push("ELEVE : " + (eleve.nom || "Non renseigné"));

      lignes.push("CLASSE : " + (eleve.classe || "Non renseignée"));

      lignes.push("MATIERE : " + (eleve.matiere || "Non renseignée"));

      lignes.push("DATE : " +
        (eleve.date || new Date().toLocaleDateString("fr-FR")));

      lignes.push("");
      lignes.push("RESULTATS");
      lignes.push("------------------------------------");

      lignes.push(
        "NOTE : " + resultat.obtenu + " / " + resultat.total
      );

      lignes.push(
        "NOTE SUR 20 : " + resultat.noteSur20 + " / 20"
      );

      lignes.push(
        "TAUX DE REUSSITE : " + resultat.pourcentage + " %"
      );

      lignes.push(
        "APPRECIATION : " +
        this.appreciation(resultat.obtenu, resultat.total)
      );

      lignes.push("");
      lignes.push("DETAIL DES QUESTIONS");
      lignes.push("------------------------------------");

      resultat.details.forEach((d, i) => {
        lignes.push("");
        lignes.push("QUESTION " + (i + 1));

        lignes.push("Enoncé : " + d.enonce);

        lignes.push(
          "Réponse de l'élève : " +
          (Array.isArray(d.reponseDonnee)
            ? d.reponseDonnee.join(", ")
            : d.reponseDonnee)
        );

        lignes.push("Bonne réponse : " + d.bonneReponse);

        lignes.push(
          "Résultat : " +
          (d.correcte ? "REUSSIE" : "ECHOUEE")
        );

        lignes.push(
          "Points : " + d.pointsObtenus + " / " + d.points
        );

        lignes.push("Objectif : " + d.objectif);

        lignes.push("Chapitre : " + d.chapitre);

        if (d.explication) {
          lignes.push("Explication : " + d.explication);
        }
      });

      lignes.push("");
      lignes.push("ANALYSE DES DIFFICULTES");
      lignes.push("------------------------------------");

      lignes.push(
        "Réussites : " + analyse.nombreReussites
      );

      lignes.push(
        "Erreurs : " + analyse.nombreErreurs
      );

      analyse.difficultes.forEach(d => {
        lignes.push(
          "- " + d.objectif +
          " : " + d.nombreErreurs + " erreur(s)"
        );
      });

      lignes.push("");
      lignes.push("REMEDIATIONS PROPOSEES");
      lignes.push("------------------------------------");

      if (remediations.length === 0) {
        lignes.push(
          "Aucune erreur relevée. Poursuivre les exercices d'approfondissement."
        );
      } else {
        remediations.forEach((r, i) => {
          lignes.push((i + 1) + ". " + r.objectif);

          lignes.push("Difficulté : " + r.difficulte);

          lignes.push("Conseil : " + r.conseil);
        });
      }

      lignes.push("");
      lignes.push("FIN DU COMPTE RENDU");

      return lignes.join("\n");
    },

    // --------------------------------------------------------
    // 8. ENVOI WHATSAPP AU PROFESSEUR
    // --------------------------------------------------------

    envoyerWhatsApp(numero, rapport) {
      if (!rapport) {
        alert("Le compte rendu est vide.");
        return false;
      }

      const telephone = String(
        numero || this.numeroProfesseur
      ).replace(/\D/g, "");

      const url =
        "https://wa.me/" +
        telephone +
        "?text=" +
        encodeURIComponent(rapport);

      global.open(url, "_blank");

      return true;
    },

    // --------------------------------------------------------
    // 9. COPIER LE COMPTE RENDU
    // --------------------------------------------------------

    async copier(rapport) {
      if (!rapport) return false;

      try {
        await global.navigator.clipboard.writeText(rapport);
        return true;

      } catch (erreur) {
        const zone = global.document.createElement("textarea");

        zone.value = rapport;

        global.document.body.appendChild(zone);

        zone.select();

        const succes =
          global.document.execCommand("copy");

        zone.remove();

        return succes;
      }
    },

    // --------------------------------------------------------
    // 10. SAUVEGARDER UN RESULTAT
    // --------------------------------------------------------

    sauvegarder(cle, donnees) {
      try {
        const nomCle = cle || CLE_HISTORIQUE;

        const historique = JSON.parse(
          global.localStorage.getItem(nomCle) || "[]"
        );

        historique.push({
          date: new Date().toISOString(),
          donnees: donnees
        });

        global.localStorage.setItem(
          nomCle,
          JSON.stringify(historique)
        );

        return true;

      } catch (erreur) {
        console.error("Erreur de sauvegarde :", erreur);
        return false;
      }
    },

    // --------------------------------------------------------
    // 11. CONSULTER L'HISTORIQUE
    // --------------------------------------------------------

    lireHistorique(cle) {
      try {
        return JSON.parse(
          global.localStorage.getItem(
            cle || CLE_HISTORIQUE
          ) || "[]"
        );

      } catch (erreur) {
        console.error("Erreur de lecture :", erreur);
        return [];
      }
    },

    // --------------------------------------------------------
    // 12. ANALYSER LES ERREURS RECURRENTES
    // --------------------------------------------------------

    analyserHistorique(cle) {
      const historique = this.lireHistorique(cle);

      const compteurs = {};

      historique.forEach(element => {
        const donnees = element.donnees || {};

        const details = donnees.details || [];

        details.filter(d => !d.correcte).forEach(d => {
          const objectif =
            d.objectif || "Non précisé";

          compteurs[objectif] =
            (compteurs[objectif] || 0) + 1;
        });
      });

      return Object.entries(compteurs)
        .map(([objectif, nombre]) => ({
          objectif,
          nombre
        }))
        .sort((a, b) => b.nombre - a.nombre);
    },

    // --------------------------------------------------------
    // 13. EFFACER L'HISTORIQUE
    // --------------------------------------------------------

    effacerHistorique(cle) {
      try {
        global.localStorage.removeItem(
          cle || CLE_HISTORIQUE
        );

        return true;

      } catch (erreur) {
        console.error("Erreur :", erreur);
        return false;
      }
    }

  };

  // MISE A DISPOSITION DU MOTEUR POUR TOUS LES DEVOIRS
  global.CEMMoteurDevoirs = MOTEUR;

})(window);

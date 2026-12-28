/* ==================================================
   CEM KEUR MADARO
   MOTEUR COMMUN DE CORRECTION DES DEVOIRS
   Mathématiques et SVT — Classes 6e à 3e
   ================================================== */

(function (global) {
  "use strict";

  const MOTEUR = {
    version: "1.0",

    // Normalisation des réponses
    normaliser(reponse) {
      if (Array.isArray(reponse)) {
        return reponse.map(x => String(x).trim().toLowerCase()).sort();
      }

      if (reponse === null || reponse === undefined) return "";

      return String(reponse)
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    },

    // Comparaison des réponses
    estCorrecte(reponse, bonneReponse) {
      const a = this.normaliser(reponse);
      const b = this.normaliser(bonneReponse);

      if (Array.isArray(a) && Array.isArray(b)) {
        return JSON.stringify(a) === JSON.stringify(b);
      }

      return a === b;
    },

    // Correction automatique
    corriger(questions, reponses) {
      let total = 0;
      let obtenu = 0;

      const details = questions.map(question => {
        const points = Number(question.points ?? 1);
        const reponse = reponses[question.id];
        const bonneReponse = question.answer;

        const correcte = this.estCorrecte(
          reponse,
          bonneReponse
        );

        total += points;

        if (correcte) obtenu += points;

        return {
          id: question.id,
          enonce: question.text || "Question",
          reponseDonnee: reponse ?? "Sans réponse",
          bonneReponse: question.plainAnswer ?? bonneReponse,
          correcte,
          points,
          pointsObtenus: correcte ? points : 0,
          explication: question.explanation || "",
          objectif: question.objective || "Non précisé",
          chapitre: question.chapter || "Non précisé"
        };
      });

      return {
        obtenu,
        total,
        pourcentage: total > 0
          ? Math.round(obtenu / total * 100)
          : 0,
        details
      };
    },

    // Appréciation de la note
    appreciation(note, bareme = 20) {
      const n = Number(note) / Number(bareme) * 20;

      if (n >= 18) return "Excellent travail";
      if (n >= 16) return "Très bon travail";
      if (n >= 14) return "Bon travail";
      if (n >= 12) return "Travail satisfaisant";
      if (n >= 10) return "Résultat acceptable";

      return "Des efforts supplémentaires sont nécessaires";
    },

    // Création du compte rendu
    creerRapport(eleve, resultat) {
      const lignes = [];

      lignes.push("CEM KEUR MADARO");
      lignes.push("COMPTE RENDU DE DEVOIR");
      lignes.push("-------------------------");
      lignes.push("Élève : " + (eleve.nom || "Non renseigné"));
      lignes.push("Classe : " + (eleve.classe || "Non renseignée"));
      lignes.push("Matière : " + (eleve.matiere || "Non renseignée"));
      lignes.push("Date : " + (eleve.date || new Date().toLocaleDateString("fr-FR")));
      lignes.push("");
      lignes.push("NOTE : " + resultat.obtenu + " / " + resultat.total);
      lignes.push("Appréciation : " +
        this.appreciation(resultat.obtenu, resultat.total));
      lignes.push("");
      lignes.push("DÉTAIL DES QUESTIONS");

      resultat.details.forEach((d, i) => {
        lignes.push("");
        lignes.push("Question " + (i + 1) + " : " + d.enonce);
        lignes.push("Réponse donnée : " + d.reponseDonnee);
        lignes.push("Bonne réponse : " + d.bonneReponse);
        lignes.push("Résultat : " +
          (d.correcte ? "RÉUSSIE" : "ÉCHOUÉE"));
        lignes.push("Objectif : " + d.objectif);

        if (d.explication) {
          lignes.push("Explication : " + d.explication);
        }
      });

      lignes.push("");
      lignes.push("FIN DU COMPTE RENDU");

      return lignes.join("\n");
    },

    // Ouverture de WhatsApp
    envoyerWhatsApp(numero, rapport) {
      const telephone = String(numero || "").replace(/\D/g, "");

      if (!rapport) {
        alert("Le compte rendu est vide.");
        return;
      }

      const url = "https://wa.me/" + telephone +
        "?text=" + encodeURIComponent(rapport);

      global.location.href = url;
    },

    // Sauvegarde locale de l'historique
    sauvegarder(cle, donnees) {
      try {
        const historique = JSON.parse(
          localStorage.getItem(cle) || "[]"
        );

        historique.push({
          date: new Date().toISOString(),
          donnees
        });

        localStorage.setItem(cle, JSON.stringify(historique));
        return true;
      } catch (erreur) {
        console.error("Erreur de sauvegarde :", erreur);
        return false;
      }
    }
  };

  global.CEMMoteurDevoirs = MOTEUR;

})(window);
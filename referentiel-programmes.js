/* ============================================================
   CEM KEUR MADARO — REFERENTIEL PEDAGOGIQUE
   Mathématiques et SVT — 6e à 3e
   Sources : GP de mathématiques (oct. 2012), GP SVT révisés
   et plans de leçons SENEMATHS / SVT fournis.
   Les intitulés sont repris des sources disponibles.
   ============================================================ */
(function (global) {
  "use strict";

  const R = {
    version: "2.0.0",
    etablissement: "CEM Keur Madaro",
    sources: {
      maths: "Guide pédagogique de mathématiques, Sénégal, octobre 2012 ; plans des chapitres SENEMATHS 5e, 4e et 3e.",
      svt: "Guides pédagogiques révisés SVT 6e et 4e ; plans de leçons SVT 5e et 3e."
    },
    programmes: {
      maths: {
        "6e": [
          ch("Nombres décimaux arithmétiques", "3 h", [
            pa("Les entiers naturels", ["Ensemble des entiers naturels et notation N", "Vocabulaire : chiffre, nombre, unité, dizaine", "Classes et rangs des chiffres"]),
            pa("Les décimaux arithmétiques", ["Partie entière et partie décimale", "Dixièmes, centièmes et millièmes", "Ensemble D et inclusion N dans D", "Appartenance, inclusion, intersection et réunion d'ensembles"])
          ]),
          ch("Proportionnalité", "4 h", [
            pa("Nombres proportionnels", ["Reconnaître une situation de proportionnalité", "Compléter un tableau de proportionnalité"]),
            pa("Pourcentages", ["Calculer un pourcentage", "Utiliser un pourcentage dans une situation courante"]),
            pa("Égalité a × … = b", ["Déterminer un facteur ou un terme manquant dans une égalité multiplicative"])
          ]),
          ch("Repérage", "4 h", [
            pa("Repérage sur la droite", ["Repérer un point sur une droite graduée", "Lire et placer une abscisse"]),
            pa("Repérage dans le plan", ["Se repérer dans un quadrillage", "Lire et placer un point dans le plan"])
          ]),
          ch("Introduction à la géométrie", "11 h", [
            pa("Observation dans l’espace", ["Observer et décrire des objets de l'espace"]),
            pa("Le plan et ses parties", ["Reconnaître le plan et ses parties"]),
            pa("Mesure des longueurs de segments — inégalité triangulaire", ["Mesurer une longueur", "Comparer des longueurs", "Utiliser l'inégalité triangulaire"])
          ])
        ],
        "5e": [
          ch("Puissance dans D", "4 h", [pa("Définition et propriétés", ["Définition d'une puissance", "Propriétés des puissances"]) ]),
          ch("Multiples et diviseurs", "10 h", [pa("Multiples", ["Reconnaître et déterminer les multiples d'un nombre"]), pa("Diviseurs", ["Reconnaître et déterminer les diviseurs d'un nombre", "Critères de divisibilité"])]),
          ch("Fractions", "8 h", [pa("Simplification des fractions", ["Simplifier une fraction"]), pa("Comparaison des fractions", ["Comparer des fractions"]), pa("Opérations sur les fractions", ["Effectuer des opérations sur les fractions"])]),
          ch("Proportionnalité", "8 h", [pa("Tableaux de proportionnalité", ["Reconnaître et compléter un tableau de proportionnalité"]), pa("Applications", ["Résoudre des problèmes de proportionnalité"])]),
          ch("Nombres décimaux relatifs", "8 h", [pa("Repérage et comparaison", ["Lire, comparer et ranger des nombres décimaux relatifs"]), pa("Opérations", ["Effectuer les opérations sur les nombres décimaux relatifs"])]),
          ch("Équations et inéquations dans ID", "4 h", [pa("Équations", ["Résoudre une équation dans D"]), pa("Inéquations", ["Résoudre une inéquation dans D"])]),
          ch("Représentation graphique d'un tableau de correspondance", "4 h", [pa("Représentation graphique", ["Lire et représenter graphiquement un tableau de correspondance"])]),
          ch("Symétrie centrale", "12 h", [pa("Construction et propriétés", ["Construire le symétrique d'un point et d'une figure", "Utiliser les propriétés de la symétrie centrale"])]),
          ch("Angles", "8 h", [pa("Vocabulaire et mesure", ["Identifier et mesurer des angles", "Comparer et construire des angles"])]),
          ch("Parallélogrammes", "8 h", [pa("Construction", ["Construire un parallélogramme"]), pa("Propriétés", ["Utiliser les propriétés des côtés, angles et diagonales"])]),
          ch("Triangles", "12 h", [pa("Construction et propriétés", ["Construire des triangles", "Utiliser les propriétés des triangles"])]),
          ch("Autres quadrilatères", "10 h", [pa("Étude des quadrilatères", ["Reconnaître et caractériser les quadrilatères étudiés"])]),
          ch("Géométrie dans l'espace", "7 h", [pa("Observation et patrons", ["Observer des solides", "Réaliser et reconnaître un patron"]), pa("Longueurs, aires et volumes", ["Déterminer des longueurs, aires et volumes selon les solides étudiés"])])
        ],
        "4e": [
          ch("Ensemble des nombres rationnels", "14 h", [
            pa("Nombres rationnels", ["Reconnaître un nombre rationnel", "Utiliser les écritures fractionnaires"]),
            pa("Opérations", ["Effectuer des opérations sur les nombres rationnels", "Respecter les priorités opératoires"])
          ]),
          ch("Calcul algébrique", "12 h", [
            pa("Expressions littérales", ["Réduire une expression littérale", "Développer une expression simple", "Factoriser une expression simple"]),
            pa("Identités et calcul", ["Utiliser les propriétés du calcul littéral"])
          ]),
          ch("Équations à une inconnue", "6 h", [
            pa("Résolution", ["Mettre en équation une situation", "Résoudre une équation à une inconnue", "Vérifier une solution"])
          ]),
          ch("Inéquations et systèmes de deux inéquations à une inconnue", "6 h", [
            pa("Inéquations", ["Résoudre une inéquation à une inconnue"]),
            pa("Systèmes", ["Résoudre un système de deux inéquations à une inconnue"])
          ]),
          ch("Applications linéaires", "6 h", [
            pa("Définition et représentation", ["Reconnaître une application linéaire", "Déterminer le coefficient d'une application linéaire", "Représenter graphiquement une application linéaire"])
          ]),
          ch("Statistiques", "7 h", [
            pa("Organisation des données", ["Organiser une série statistique", "Déterminer les effectifs et les fréquences"]),
            pa("Représentations et paramètres", ["Construire et interpréter un diagramme", "Déterminer les paramètres étudiés dans le programme"])
          ]),
          ch("Distances", "7 h", [
            pa("Positions relatives", ["Étudier les positions relatives de deux cercles", "Déterminer la distance d'un point à une droite", "Utiliser la bissectrice"])
          ]),
          ch("Droites des milieux", "5 h", [
            pa("Propriétés", ["Identifier et utiliser les propriétés de la droite des milieux dans un triangle"])
          ]),
          ch("Droites remarquables dans un triangle", "7 h", [
            pa("Médiatrices, hauteurs, médianes et bissectrices", ["Reconnaître les droites remarquables d'un triangle", "Utiliser leurs propriétés"])
          ]),
          ch("Triangle rectangle", "8 h", [
            pa("Propriétés et applications", ["Reconnaître un triangle rectangle", "Utiliser les propriétés du triangle rectangle"])
          ]),
          ch("Translations et vecteurs", "8 h", [
            pa("Translation", ["Construire l'image d'une figure par translation"]),
            pa("Vecteurs", ["Représenter et utiliser un vecteur dans les situations étudiées"])
          ]),
          ch("Géométrie dans l'espace", "7 h", [
            pa("Solides", ["Identifier et décrire les solides étudiés", "Exploiter les représentations de solides"])
          ])
        ],
        "3e": [
          ch("Racine carrée", "12 h", [
            pa("Définition et propriétés", ["Définir et utiliser la racine carrée", "Simplifier une expression contenant une racine carrée"]),
            pa("Calculs", ["Effectuer des opérations sur les racines carrées"])
          ]),
          ch("Applications affines et par intervalles", "10 h", [
            pa("Applications affines", ["Reconnaître une application affine", "Déterminer les paramètres d'une application affine", "Représenter graphiquement une application affine"]),
            pa("Applications par intervalles", ["Étudier une application définie par intervalles"])
          ]),
          ch("Équations et inéquations du 1er degré à une inconnue", "10 h", [
            pa("Équations", ["Résoudre une équation du premier degré à une inconnue"]),
            pa("Inéquations", ["Résoudre une inéquation du premier degré à une inconnue"])
          ]),
          ch("Équations et systèmes du 1er degré à deux inconnues", "8 h", [
            pa("Équations à deux inconnues", ["Reconnaître une équation du premier degré à deux inconnues"]),
            pa("Systèmes", ["Résoudre un système par substitution", "Résoudre un système par comparaison", "Résoudre un système par addition", "Interpréter graphiquement un système"])
          ]),
          ch("Inéquations et systèmes à deux inconnues", "4 h", [
            pa("Inéquations", ["Représenter les solutions d'une inéquation à deux inconnues"]),
            pa("Systèmes", ["Déterminer graphiquement les solutions d'un système d'inéquations"])
          ]),
          ch("Statistiques", "8 h", [
            pa("Séries statistiques", ["Organiser une série statistique", "Calculer les effectifs et les fréquences cumulés"]),
            pa("Représentations et paramètres", ["Construire et interpréter des diagrammes", "Déterminer les paramètres de position étudiés"])
          ]),
          ch("Thalès", "9 h", [
            pa("Théorème de Thalès", ["Utiliser le théorème de Thalès", "Calculer des longueurs"]),
            pa("Réciproque", ["Utiliser la réciproque du théorème de Thalès"])
          ]),
          ch("Trigonométrie", "7 h", [
            pa("Rapports trigonométriques", ["Utiliser les rapports trigonométriques dans un triangle rectangle", "Calculer une longueur ou un angle"])
          ]),
          ch("Angle inscrit", "6 h", [
            pa("Angles inscrits et angles au centre", ["Reconnaître un angle inscrit", "Utiliser les propriétés des angles inscrits"])
          ]),
          ch("Vecteurs", "8 h", [
            pa("Opérations et propriétés", ["Représenter un vecteur", "Utiliser les opérations sur les vecteurs"])
          ]),
          ch("Repérage dans le plan", "12 h", [
            pa("Coordonnées", ["Repérer un point dans le plan", "Déterminer les coordonnées d'un point"]),
            pa("Applications", ["Utiliser les coordonnées dans des problèmes géométriques"])
          ]),
          ch("Transformations", "8 h", [
            pa("Transformations du plan", ["Reconnaître et construire les transformations étudiées", "Utiliser leurs propriétés"])
          ]),
          ch("Géométrie dans l'espace", "12 h", [
            pa("Solides et mesures", ["Étudier les solides du programme", "Calculer des aires et des volumes dans les situations étudiées"])
          ])
        ]
      },
      svt: {
        "6e": [
          ch("Les composantes de l'environnement", "Durée selon le plan de cours", [
            pa("Identification et classification", [
              "Identifier les composantes de l'environnement",
              "Classer les composantes de l'environnement"
            ]),
            pa("Herbier et collection", [
              "Réaliser un herbier ou une collection",
              "Présenter un compte rendu du travail réalisé"
            ])
          ]),
          ch("Les relations dans l'environnement", "Durée selon le plan de cours", [
            pa("Relations entre les êtres vivants", [
              "Identifier les relations entre les êtres vivants"
            ]),
            pa("Influence des facteurs du milieu", [
              "Expliquer l'influence des facteurs du milieu sur les êtres vivants"
            ]),
            pa("Actions de l'homme", [
              "Identifier les actions de l'homme sur l'environnement"
            ])
          ]),
          ch("Les adaptations aux déplacements en milieu terrestre", "Durée selon le plan de cours", [
            pa("Modes de déplacement", [
              "Identifier différents modes de déplacement des animaux"
            ]),
            pa("Le saut chez le lapin", [
              "Étudier les caractéristiques du saut chez le lapin"
            ]),
            pa("Les parties du membre", [
              "Identifier les parties du membre étudié"
            ]),
            pa("Adaptation convergente", [
              "Mettre en évidence des adaptations convergentes au déplacement"
            ])
          ]),
          ch("La cellule et la division cellulaire", "Durée selon le plan de cours", [
            pa("Notion de cellule", [
              "Définir la cellule",
              "Identifier les éléments constitutifs d'une cellule"
            ]),
            pa("Division cellulaire", [
              "Étudier le phénomène de division cellulaire"
            ])
          ]),
          ch("Les paysages", "Durée selon le plan de cours", [
            pa("Éléments du paysage", [
              "Identifier les éléments constitutifs d'un paysage"
            ]),
            pa("Représentation du relief", [
              "Représenter le relief sur une carte"
            ]),
            pa("Diversité des paysages", [
              "Décrire la diversité des paysages",
              "Comparer des paysages de différentes régions"
            ]),
            pa("Évolution des paysages", [
              "Expliquer les modifications des paysages",
              "Identifier les causes de l'évolution des paysages"
            ]),
            pa("Situation d'intégration", [
              "Mobiliser les connaissances sur les paysages dans une situation d'intégration"
            ])
          ])
        ],
        "5e": [
          ch("Le cadre de vie", "Durée selon le plan de cours", [
            pa("Étude du cadre de vie", [
              "Décrire le cadre de vie"
            ])
          ]),
          ch("Les pollutions et leurs conséquences", "Durée selon le plan de cours", [
            pa("Pollutions", [
              "Identifier les différentes formes de pollution",
              "Expliquer les conséquences des pollutions"
            ])
          ]),
          ch("L'alimentation des animaux et les régimes alimentaires", "Durée selon le plan de cours", [
            pa("Régimes alimentaires", [
              "Identifier les régimes alimentaires des animaux",
              "Relier les aliments au régime alimentaire"
            ])
          ]),
          ch("Les besoins de l'organisme et la mauvaise alimentation", "Durée selon le plan de cours", [
            pa("Besoins alimentaires", [
              "Identifier les besoins alimentaires de l'organisme",
              "Expliquer les conséquences d'une mauvaise alimentation"
            ])
          ]),
          ch("La respiration chez les animaux", "Durée selon le plan de cours", [
            pa("Respiration animale", [
              "Étudier les modalités de respiration chez les animaux"
            ])
          ]),
          ch("La reproduction chez les animaux", "Durée selon le plan de cours", [
            pa("Reproduction animale", [
              "Étudier la reproduction chez les animaux"
            ])
          ]),
          ch("La reproduction des plantes à fleurs", "Durée selon le plan de cours", [
            pa("Reproduction des plantes à fleurs", [
              "Décrire les phénomènes de reproduction des plantes à fleurs"
            ])
          ]),
          ch("La reproduction des plantes sans fleurs", "Durée selon le plan de cours", [
            pa("Reproduction des plantes sans fleurs", [
              "Étudier la reproduction des plantes sans fleurs"
            ])
          ]),
          ch("Les sols", "Durée selon le plan de cours", [
            pa("Étude des sols", [
              "Décrire les caractéristiques des sols"
            ])
          ]),
          ch("Genèse et évolution des sols", "Durée selon le plan de cours", [
            pa("Formation et évolution", [
              "Expliquer la genèse des sols",
              "Décrire l'évolution des sols"
            ])
          ]),
          ch("L'origine des roches sédimentaires", "Durée selon le plan de cours", [
            pa("Formation des roches sédimentaires", [
              "Étudier l'origine des roches sédimentaires"
            ])
          ]),
          ch("Importance et gestion des roches sédimentaires", "Durée selon le plan de cours", [
            pa("Importance et gestion", [
              "Expliquer l'importance des roches sédimentaires",
              "Identifier des mesures de gestion des ressources"
            ])
          ])
        ],
        "4e": [
          ch("La digestion et l'absorption intestinale chez l'homme", "Durée selon le GP", [
            pa("Les étapes de la digestion", [
              "Identifier les différentes étapes de la digestion"
            ]),
            pa("Importance de la mastication", [
              "Expliquer l'importance de la mastication dans la digestion"
            ]),
            pa("Importance des enzymes digestives", [
              "Expliquer le rôle des enzymes digestives"
            ]),
            pa("Le phénomène de digestion", [
              "Décrire les transformations des aliments au cours de la digestion"
            ]),
            pa("L'absorption intestinale", [
              "Expliquer le phénomène d'absorption intestinale"
            ])
          ]),
          ch("Le sang : composition et maladies", "Durée selon le GP", [
            pa("Les composantes du sang", [
              "Identifier les composantes du sang",
              "Décrire le rôle des composantes du sang"
            ]),
            pa("Les maladies du sang", [
              "Identifier des maladies du sang",
              "Expliquer leurs conséquences"
            ])
          ]),
          ch("Le volcanisme", "Durée selon le GP", [
            pa("Manifestations et types d'éruptions", [
              "Décrire les manifestations du volcanisme",
              "Distinguer les types d'éruptions"
            ]),
            pa("Produits volcaniques et origine", [
              "Identifier les produits volcaniques",
              "Expliquer leur origine"
            ]),
            pa("Appareil volcanique et répartition", [
              "Schématiser un appareil volcanique",
              "Étudier la répartition des volcans"
            ]),
            pa("Dangers et protection", [
              "Identifier les dangers du volcanisme",
              "Proposer des mesures de protection"
            ])
          ])
        ],
        "3e": [
          ch("Le fonctionnement du système nerveux", "Durée selon le plan de leçons", [
            pa("Étude du système nerveux", [
              "Étudier le fonctionnement du système nerveux"
            ])
          ]),
          ch("La vision", "Durée selon le plan de leçons", [
            pa("Étude de la vision", [
              "Étudier le phénomène de la vision"
            ])
          ]),
          ch("La respiration humaine", "Durée selon le plan de leçons", [
            pa("Appareil respiratoire et respiration", [
              "Étudier la respiration chez l'homme"
            ])
          ]),
          ch("Les phénomènes énergétiques accompagnant la respiration", "Durée selon le plan de leçons", [
            pa("Phénomènes énergétiques", [
              "Étudier les phénomènes énergétiques accompagnant la respiration"
            ])
          ]),
          ch("La fermentation", "Durée selon le plan de leçons", [
            pa("Étude de la fermentation", [
              "Décrire le phénomène de fermentation"
            ])
          ]),
          ch("Le rôle du rein, l'excrétion et la régulation du milieu intérieur", "Durée selon le plan de leçons", [
            pa("Fonctionnement du rein", [
              "Étudier le rôle du rein dans l'excrétion et la régulation du milieu intérieur"
            ])
          ]),
          ch("L'immunité et la réponse immunitaire", "Durée selon le plan de leçons", [
            pa("Immunité", [
              "Étudier les mécanismes de l'immunité et de la réponse immunitaire"
            ])
          ]),
          ch("Le système immunitaire", "Durée selon le plan de leçons", [
            pa("Organisation et fonctionnement", [
              "Étudier le système immunitaire"
            ])
          ]),
          ch("Les groupes sanguins", "Durée selon le plan de leçons", [
            pa("Groupes sanguins", [
              "Identifier les groupes sanguins étudiés"
            ])
          ]),
          ch("L'aide à l'immunité", "Durée selon le plan de leçons", [
            pa("Aide à l'immunité", [
              "Étudier les moyens d'aide à l'immunité"
            ])
          ]),
          ch("Le VIH/SIDA", "Durée selon le plan de leçons", [
            pa("VIH et SIDA", [
              "Étudier le VIH/SIDA et les moyens de prévention"
            ])
          ]),
          ch("La tectonique des plaques", "Durée selon le plan de leçons", [
            pa("Mouvements des plaques", [
              "Étudier la tectonique des plaques"
            ])
          ]),
          ch("La formation des roches métamorphiques", "Durée selon le plan de leçons", [
            pa("Roches métamorphiques", [
              "Expliquer la formation des roches métamorphiques"
            ])
          ]),
          ch("Le cycle des roches", "Durée selon le plan de leçons", [
            pa("Cycle des roches", [
              "Décrire le cycle des roches"
            ])
          ]),
          ch("La chronologie en géologie", "Durée selon le plan de leçons", [
            pa("Chronologie géologique", [
              "Étudier la chronologie des événements géologiques"
            ])
          ])
        ]
      }
    }
  };

  function ch(nom, duree, parties) {
    return { nom: nom, duree: duree, parties: parties || [] };
  }

  function pa(nom, objectifs) {
    return {
      nom: nom,
      sousParties: [{
        nom: nom,
        objectifs: objectifs || []
      }]
    };
  }
  /* =========================================================
     FONCTIONS DE LIAISON AVEC LE GENERATEUR DE DEVOIRS
     ========================================================= */

  function normaliserMatiere(matiere) {
    const m = String(matiere || "").toLowerCase();

    if (m.includes("math")) return "maths";
    if (m.includes("svt")) return "svt";

    return m;
  }

  function normaliserClasse(classe) {
    return String(classe || "")
      .toLowerCase()
      .replace(/\s+/g, "");
  }

  function obtenirChapitres(matiere, classe) {
    const m = normaliserMatiere(matiere);
    const c = normaliserClasse(classe);

    const liste = R.programmes[m] && R.programmes[m][c];

    if (!Array.isArray(liste)) return [];

    return liste.map(function (chapitre) {
      return chapitre.nom;
    });
  }

  function obtenirChapitre(matiere, classe, nomChapitre) {
    const m = normaliserMatiere(matiere);
    const c = normaliserClasse(classe);

    const liste = R.programmes[m] && R.programmes[m][c];

    if (!Array.isArray(liste)) return null;

    return liste.find(function (chapitre) {
      return chapitre.nom === nomChapitre;
    }) || null;
  }

  function obtenirParties(matiere, classe, nomChapitre) {
    const chapitre = obtenirChapitre(
      matiere,
      classe,
      nomChapitre
    );

    if (!chapitre) return [];

    return chapitre.parties || [];
  }

  function obtenirSousParties(
    matiere,
    classe,
    nomChapitre,
    nomPartie
  ) {
    const parties = obtenirParties(
      matiere,
      classe,
      nomChapitre
    );

    const partie = parties.find(function (p) {
      return p.nom === nomPartie;
    });

    return partie ? (partie.sousParties || []) : [];
  }

  function obtenirObjectifs(
    matiere,
    classe,
    nomChapitre,
    nomPartie
  ) {
    const sousParties = obtenirSousParties(
      matiere,
      classe,
      nomChapitre,
      nomPartie
    );

    const objectifs = [];

    sousParties.forEach(function (sousPartie) {
      (sousPartie.objectifs || []).forEach(function (objectif) {
        if (!objectifs.includes(objectif)) {
          objectifs.push(objectif);
        }
      });
    });

    return objectifs;
  }

  function obtenirToutLeReferentiel(matiere, classe) {
    const m = normaliserMatiere(matiere);
    const c = normaliserClasse(classe);

    return (R.programmes[m] && R.programmes[m][c]) || [];
  }
  /* =========================================================
     EXPORTATION DES FONCTIONS
     ========================================================= */

  R.obtenirChapitres = obtenirChapitres;
  R.obtenirChapitre = obtenirChapitre;
  R.obtenirParties = obtenirParties;
  R.obtenirSousParties = obtenirSousParties;
  R.obtenirObjectifs = obtenirObjectifs;
  R.obtenirToutLeReferentiel = obtenirToutLeReferentiel;

  global.REFERENTIEL_PROGRAMMES = R;

  global.obtenirChapitres = obtenirChapitres;
  global.obtenirChapitre = obtenirChapitre;
  global.obtenirParties = obtenirParties;
  global.obtenirSousParties = obtenirSousParties;
  global.obtenirObjectifs = obtenirObjectifs;

})(window);

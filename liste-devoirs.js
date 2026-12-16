
const PROPRIETAIRE = "diaw-bot";
const DEPOT = "suivi_eleves-";

async function chargerDevoirs() {
  const url = `https://api.github.com/repos/${PROPRIETAIRE}/${DEPOT}/contents/?ref=main`;

  const reponse = await fetch(url);
  if (!reponse.ok) {
  const erreur = await reponse.text();
  throw new Error("GitHub : " + reponse.status + " - " + erreur);
}

  const fichiers = await reponse.json();

  const classes = ["6e", "5e", "4e", "3e"];
  const matieres = ["maths", "svt"];

  const contenu = document.getElementById("contenu");
  contenu.innerHTML = "";

  classes.forEach(classe => {
    const carte = document.createElement("section");
    carte.className = "card";

    const titre = document.createElement("h2");
    titre.textContent = "Classe de " + classe;
    carte.appendChild(titre);

    matieres.forEach(matiere => {
      const sousTitre = document.createElement("h3");
      sousTitre.textContent =
        matiere === "maths" ? "Mathématiques" : "SVT";
      carte.appendChild(sousTitre);

      const devoirs = fichiers
        .filter(f => f.type === "file" && f.name.toLowerCase().startsWith(classe + "-" + matiere) && f.name.toLowerCase().endsWith(".html"))
        .sort((a, b) => a.name.localeCompare(b.name, "fr", {numeric:true}));

      if (devoirs.length === 0) {
        const vide = document.createElement("p");
        vide.textContent = "Aucun devoir disponible.";
        carte.appendChild(vide);
      }

      devoirs.forEach((fichier, index) => {
        const lien = document.createElement("a");
        lien.href = "./" + encodeURIComponent(fichier.name);
        lien.textContent = "Devoir " + (index + 1);
        carte.appendChild(lien);
      });
    });

    contenu.appendChild(carte);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  chargerDevoirs().catch(erreur => {
    document.getElementById("contenu").textContent =
      "Erreur de chargement : " + erreur.message;
  });
});

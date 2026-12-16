
const classes = ["6e", "5e", "4e", "3e"];
const matieres = ["maths", "svt"];

async function chargerDevoirs() {
  const fichiers = await fetch("./").then(r => r.text());

  const liens = [...fichiers.matchAll(
    /href="([^"]+\.html)"/gi
  )].map(m => decodeURIComponent(m[1]));

  const devoirs = {};

  classes.forEach(classe => {
    devoirs[classe] = {};

    matieres.forEach(matiere => {
      devoirs[classe][matiere] = liens.filter(f => {
        const nom = f.toLowerCase().split("/").pop();
        return nom.startsWith(`${classe}-${matiere}`);
      });
    });
  });

  return devoirs;
}

chargerDevoirs().then(data => {
  console.log("Devoirs détectés :", data);
});

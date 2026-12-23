
(function () {
  "use strict";

  const PHONE = "221776849061";

  function toBase64Url(bytes) {
    let binary = "";
    bytes.forEach(b => binary += String.fromCharCode(b));
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }

  function fromBase64Url(value) {
    value = value.replace(/-/g, "+").replace(/_/g, "/");
    while (value.length % 4) value += "=";

    const binary = atob(value);
    return Uint8Array.from(binary, c => c.charCodeAt(0));
  }

  async function compress(data) {
    if (!("CompressionStream" in window)) {
      throw new Error("Compression non disponible sur ce navigateur.");
    }

    const stream = new Blob([
      JSON.stringify(data)
    ]).stream().pipeThrough(new CompressionStream("gzip"));

    const buffer = await new Response(stream).arrayBuffer();
    return toBase64Url(new Uint8Array(buffer));
  }

  async function decompress(value) {
    if (!("DecompressionStream" in window)) {
      throw new Error("Décompression non disponible sur ce navigateur.");
    }

    const bytes = fromBase64Url(value);

    const stream = new Blob([bytes])
      .stream()
      .pipeThrough(new DecompressionStream("gzip"));

    const text = await new Response(stream).text();
    return JSON.parse(text);
  }

  function val(obj, names) {
    for (const name of names) {
      if (obj && obj[name] !== undefined && obj[name] !== null) {
        return obj[name];
      }
    }
    return "";
  }

  function escapeHTML(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);
  }

  function normalize(report) {
    return {
      institution: val(report, ["institution", "etablissement"]),
      title: val(report, ["title", "titre"]),
      teacher: val(report, ["teacher", "professeur"]),
      student: val(report, ["student", "eleve"]),
      className: val(report, ["className", "classe"]),
      subject: val(report, ["subject", "matiere"]),
      date: val(report, ["date"]),
      lesson: val(report, ["lesson", "lecon"]),
      score: val(report, ["score", "note"]),
      appreciation: val(report, ["appreciation"]),
      questions: (report.questions || []).map(q => ({
        prompt: val(q, ["prompt", "question"]),
        answer: val(q, ["answer", "reponseEleve", "reponse"]),
        expected: val(q, ["expected", "correction", "reponseAttendue"]),
        status: val(q, ["status", "resultat", "statut"]),
        points: val(q, ["points", "bareme"]),
        pointsEarned: val(q, [
          "pointsEarned", "pointsObtenus", "pointsObtenu"
        ]),
        explanation: val(q, ["explanation", "explication"])
      }))
    };
  }

  async function send(report, phone) {
    const newTab = window.open("about:blank", "_blank");

    if (!newTab) {
      alert("Autorise les fenêtres pop-up pour envoyer le compte rendu.");
      return;
    }

    try {
      const encoded = await compress(normalize(report));

      const link = location.href.split("#")[0] +
        "#rapport=" + encoded;

      const message =
        "Bonjour Professeur. Voici mon compte rendu détaillé du devoir :\n" +
        link;

      const number = PHONE;

      newTab.location.href =
        "https://wa.me/" + number +
        "?text=" + encodeURIComponent(message);

    } catch (error) {
      newTab.close();
      alert("Erreur lors de la préparation du compte rendu : " + error.message);
    }
  }

  function display(report) {
    const r = normalize(report);

    const rows = r.questions.map((q, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${escapeHTML(q.prompt)}</td>
        <td>${escapeHTML(q.answer)}</td>
        <td>${escapeHTML(q.expected)}</td>
        <td>${escapeHTML(q.status)}</td>
        <td>${escapeHTML(q.pointsEarned)} / ${escapeHTML(q.points)}</td>
        <td>${escapeHTML(q.explanation)}</td>
      </tr>
    `).join("");

    document.open();
    document.write(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Compte rendu détaillé</title>
<style>
body {
  font-family: Arial, sans-serif;
  margin: 15px;
  color: #222;
  line-height: 1.5;
}
h1, h2 { text-align: center; }
h1 { font-size: 22px; }
.identity {
  border: 1px solid #777;
  padding: 12px;
  margin: 15px 0;
  line-height: 1.9;
}
.score {
  text-align: center;
  font-size: 24px;
  font-weight: bold;
  margin: 20px;
}
.table-container { overflow-x: auto; }
table {
  width: 100%;
  min-width: 850px;
  border-collapse: collapse;
  font-size: 12px;
}
th, td {
  border: 1px solid #777;
  padding: 7px;
  text-align: left;
  vertical-align: top;
}
th { background: #e8edf2; }
.note {
  background: #fff4d6;
  padding: 12px;
  margin-top: 18px;
}
button {
  padding: 12px 20px;
  margin: 15px 5px;
  border: 0;
  border-radius: 5px;
  background: #176b3a;
  color: white;
  font-size: 15px;
}
@media print {
  button { display: none; }
  body { margin: 8mm; }
  table { font-size: 10px; }
}
</style>
</head>
<body>

<h1>${escapeHTML(r.institution || "CEM Keur Madaro")}</h1>
<h2>${escapeHTML(r.title || r.lesson || "Évaluation")}</h2>

<div class="identity">
<strong>Professeur :</strong> ${escapeHTML(r.teacher)}<br>
<strong>Élève :</strong> ${escapeHTML(r.student)}<br>
<strong>Classe :</strong> ${escapeHTML(r.className)}<br>
<strong>Matière :</strong> ${escapeHTML(r.subject)}<br>
<strong>Date :</strong> ${escapeHTML(r.date)}<br>
<strong>Leçon :</strong> ${escapeHTML(r.lesson)}
</div>

<div class="score">
Note : ${escapeHTML(r.score)} / 20
</div>

<p><strong>Appréciation :</strong> ${escapeHTML(r.appreciation)}</p>

<h2>Détail des réponses</h2>

<div class="table-container">
<table>
<thead>
<tr>
<th>N°</th>
<th>Question</th>
<th>Réponse de l'élève</th>
<th>Réponse attendue</th>
<th>Résultat</th>
<th>Points</th>
<th>Explication</th>
</tr>
</thead>
<tbody>
${rows || '<tr><td colspan="7">Aucune question disponible.</td></tr>'}
</tbody>
</table>
</div>

<div class="note">
<strong>Important :</strong>
Les réponses rédigées et les points auto-attribués par l'élève
doivent être vérifiés par le professeur.
</div>

<div style="text-align:center">
<button onclick="window.print()">Imprimer / Enregistrer en PDF</button>
</div>

</body>
</html>`);
    document.close();
  }

  window.RapportCommun = {
    send: send
  };

  async function openReport() {
    const match = location.hash.match(/#rapport=([^&]+)/);

    if (!match) return;

    try {
      const report = await decompress(match[1]);
      display(report);
    } catch (error) {
      document.body.innerHTML =
        "<h2>Impossible de lire ce compte rendu.</h2>" +
        "<p>Le lien est incomplet ou le navigateur ne prend pas en charge la décompression.</p>";
    }
  }

  openReport();

})();

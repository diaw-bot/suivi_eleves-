
(function () {
  "use strict";

  function encode(data) {
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    let binary = "";
    bytes.forEach(b => binary += String.fromCharCode(b));
    return btoa(binary)
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");
  }

  function decode(value) {
    value = value.replace(/-/g, "+").replace(/_/g, "/");
    while (value.length % 4) value += "=";
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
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

  function firstValue(obj, names) {
    for (const name of names) {
      if (obj[name] !== undefined && obj[name] !== null) {
        return obj[name];
      }
    }
    return "";
  }

  function send(report, phone) {
    const link = location.href.split("#")[0] +
      "#rapport=" + encode(report);

    const message =
      "Bonjour Professeur. Voici mon compte rendu détaillé du devoir :\n" +
      link;

    const number = String(phone || "221776849061").replace(/\D/g, "");

    if (!number) {
      alert("Le numéro WhatsApp du professeur est incorrect.");
      return;
    }

    window.open(
      "https://wa.me/" + number + "?text=" +
      encodeURIComponent(message),
      "_blank"
    );
  }

  function display(report) {
    const questions = report.questions || [];

    const rows = questions.map((q, i) => {
      const prompt = firstValue(q, ["prompt", "question"]);
      const answer = firstValue(q, ["answer", "reponse"]);
      const expected = firstValue(q, [
        "expected", "reponseAttendue", "correction"
      ]);
      const status = firstValue(q, [
        "status", "resultat", "statut"
      ]);
      const earned = firstValue(q, [
        "pointsEarned", "pointsObtenus", "pointsObtenu"
      ]);
      const points = firstValue(q, [
        "points", "bareme"
      ]);
      const explanation = firstValue(q, [
        "explanation", "explication"
      ]);

      return `
        <tr>
          <td>${i + 1}</td>
          <td>${escapeHTML(prompt)}</td>
          <td>${escapeHTML(answer)}</td>
          <td>${escapeHTML(expected)}</td>
          <td>${escapeHTML(status)}</td>
          <td>${escapeHTML(earned)} / ${escapeHTML(points)}</td>
          <td>${escapeHTML(explanation)}</td>
        </tr>
      `;
    }).join("");

    document.open();
    document.write(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Compte rendu détaillé du devoir</title>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 15px;
  color: #222;
  line-height: 1.5;
}
h1, h2 {
  text-align: center;
}
h1 {
  font-size: 22px;
}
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
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
th, td {
  border: 1px solid #777;
  padding: 7px;
  text-align: left;
  vertical-align: top;
}
th {
  background: #e8edf2;
}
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
@media (max-width: 700px) {
  .table-container {
    overflow-x: auto;
  }
  table {
    min-width: 900px;
  }
}
@media print {
  button {
    display: none;
  }
  body {
    margin: 8mm;
  }
  table {
    font-size: 10px;
  }
}
</style>
</head>

<body>

<h1>${escapeHTML(report.institution || "CEM Keur Madaro")}</h1>

<h2>${escapeHTML(report.title || report.lesson || "Évaluation")}</h2>

<div class="identity">
<strong>Professeur :</strong> ${escapeHTML(report.teacher)}<br>
<strong>Élève :</strong> ${escapeHTML(report.student)}<br>
<strong>Classe :</strong> ${escapeHTML(report.className)}<br>
<strong>Matière :</strong> ${escapeHTML(report.subject)}<br>
<strong>Date :</strong> ${escapeHTML(report.date)}<br>
<strong>Leçon :</strong> ${escapeHTML(report.lesson)}
</div>

<div class="score">
Note : ${escapeHTML(report.score)} / 20
</div>

<p>
<strong>Appréciation :</strong>
${escapeHTML(report.appreciation)}
</p>

<h2>Détail des réponses de l'élève</h2>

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
<button onclick="window.print()">
Imprimer / Enregistrer en PDF
</button>
</div>

</body>
</html>`);

    document.close();
  }

  window.RapportCommun = {
    send: send
  };

  const match = location.hash.match(/#rapport=([^&]+)/);

  if (match) {
    try {
      display(decode(match[1]));
    } catch (error) {
      document.body.innerHTML =
        "<p>Impossible de lire ce compte rendu. Le lien est peut-être incomplet.</p>";
    }
  }
})();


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
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;"
    })[c]);
  }

  function send(report, phone) {
    const link = location.href.split("#")[0] + "#rapport=" + encode(report);
    const message = "Bonjour Professeur. Voici mon compte rendu détaillé du devoir :\n" + link;
    const number = String(phone || "").replace(/\D/g, "");
    window.open(
      "https://wa.me/" + number + "?text=" + encodeURIComponent(message),
      "_blank"
    );
  }

  function display(report) {
    const questions = report.questions || [];
    const rows = questions.map((q, i) => `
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
<title>Compte rendu du devoir</title>
<style>
body{font-family:Arial,sans-serif;margin:15px;color:#222}
h1,h2{text-align:center}
h1{font-size:22px}
.identity{border:1px solid #777;padding:12px;margin:15px 0;line-height:1.8}
.score{text-align:center;font-size:23px;font-weight:bold;margin:18px}
table{width:100%;border-collapse:collapse;font-size:12px}
th,td{border:1px solid #777;padding:7px;text-align:left;vertical-align:top}
th{background:#e8edf2}
button{padding:12px 20px;margin:15px 5px;border:0;border-radius:5px;background:#176b3a;color:white;font-size:15px}
.note{background:#fff4d6;padding:10px;margin-top:15px}
@media print{button{display:none}body{margin:8mm}table{font-size:10px}}
</style>
</head>
<body>
<h1>${escapeHTML(report.institution || "Compte rendu du devoir")}</h1>
<h2>${escapeHTML(report.title || report.lesson || "Évaluation")}</h2>
<div class="identity">
<strong>Professeur :</strong> ${escapeHTML(report.teacher || "")}<br>
<strong>Élève :</strong> ${escapeHTML(report.student || "")}<br>
<strong>Classe :</strong> ${escapeHTML(report.className || "")}<br>
<strong>Matière :</strong> ${escapeHTML(report.subject || "")}<br>
<strong>Date :</strong> ${escapeHTML(report.date || "")}<br>
<strong>Leçon :</strong> ${escapeHTML(report.lesson || "")}
</div>
<div class="score">Note : ${escapeHTML(report.score)} / 20</div>
<p><strong>Appréciation :</strong> ${escapeHTML(report.appreciation || "")}</p>
<h2>Détail des réponses</h2>
<table>
<thead><tr>
<th>N°</th><th>Question</th><th>Réponse de l'élève</th>
<th>Réponse attendue</th><th>Résultat</th><th>Points</th><th>Explication</th>
</tr></thead>
<tbody>${rows}</tbody>
</table>
<div class="note">
<strong>Important :</strong> Les réponses rédigées et les points auto-attribués par l'élève doivent être vérifiés par le professeur.
</div>
<div style="text-align:center">
<button onclick="window.print()">Imprimer / Enregistrer en PDF</button>
</div>
</body></html>`);
    document.close();
  }

  window.RapportCommun = { send: send };

  const match = location.hash.match(/#rapport=([^&]+)/);
  if (match) {
    try {
      display(decode(match[1]));
    } catch (error) {
      document.body.innerHTML = "<p>Impossible de lire ce compte rendu. Le lien est peut-être incomplet.</p>";
    }
  }
})();

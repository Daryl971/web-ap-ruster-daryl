// Effectif de l'équipe Blue Horizon
const joueurs = [
    { pseudo: "Maple", poste: "Support", scoreSaison: 2510 },
    { pseudo: "Quill", poste: "Initiateur", scoreSaison: 1870 },
    { pseudo: "Frostbyte", poste: "Duelliste", scoreSaison: 3620, "score-eleve": true },
];
joueurs.sort((a, b) => a.scoreSaison - b.scoreSaison);
let lignesTableau = "";
for (const joueur of joueurs) {
    let classeScore = joueur["score-eleve"] ? "score-eleve" : "";
    lignesTableau += "<tr><td>" + joueur.pseudo + "</td><td>" + joueur.poste + "</td><td class='" + classeScore + "'>" + joueur.scoreSaison + "</td></tr>";
}

document.querySelector("#corps-tableau").innerHTML = lignesTableau;

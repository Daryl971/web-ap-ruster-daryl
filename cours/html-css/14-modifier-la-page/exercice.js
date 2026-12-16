// Informations sur un joueur de l'équipe Silent Vipers
const pseudoJoueur = "Serpent";
const posteJoueur = "Duelliste";
const scoreSaison = 6140;
const nomJoueur = document.querySelector("#nom-joueur");
const statutJoueur = document.querySelector("#statut-joueur");

nomJoueur.textContent = pseudoJoueur;
statutJoueur.textContent = `Poste: ${posteJoueur}, Score de la saison: ${scoreSaison}`;
const commentaire = "Ce joueur est <strong>en pleine forme</strong> cette saison.";
statutJoueur.innerHTML += `<br>${commentaire}`;

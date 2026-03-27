// XP maximum pour gagner la partie
const XP_MAX = 200;

// Total de points XP du joueur
let xp = 0;

// Affiche des messages de bienvenue dans la console au chargement de la page
function afficherBienvenue() {
  console.log("Bienvenue dans Ma Formation IA !");
  console.log("La page a chargé avec succès. Bonne formation !");
}

// Met à jour le texte XP, la barre de progression et déclenche l'animation pop
function mettreAJourAffichage() {
  // Empêche xp de dépasser XP_MAX
  if (xp > XP_MAX) xp = XP_MAX;

  // Récupère l'élément du compteur
  const el = document.getElementById("affichage-xp");
  el.textContent = "Mon XP : " + xp;

  // Relance l'animation pop à chaque gain d'XP
  el.classList.remove("pop");
  void el.offsetWidth; // force le navigateur à recalculer pour relancer l'animation
  el.classList.add("pop");

  // Calcule le pourcentage de remplissage (entre 0 et 100)
  const pct = (xp / XP_MAX) * 100;

  // Applique la largeur en % à la barre de remplissage
  document.getElementById("barre-xp-remplissage").style.width = pct + "%";

  // Met à jour le libellé à droite de la barre
  document.getElementById("barre-xp-pct").textContent = xp + " / " + XP_MAX + " XP";
}

// Affiche un message temporaire sous les boutons (succès ou échec)
function afficherMessage(texte, type) {
  const msg = document.getElementById("message-jeu");
  msg.textContent = texte;
  // "type" vaut "succes" ou "echec", utilisé par le CSS pour la couleur
  msg.className = "message-jeu " + type;

  // Efface le message après 1,5 seconde
  setTimeout(function () {
    msg.textContent = "";
    msg.className = "message-jeu";
  }, 1500);
}

// Vérifie si le joueur a atteint 200 XP (victoire)
function verifierNiveau() {
  if (xp >= XP_MAX) {
    // Cache les deux boutons
    document.querySelector(".boutons-jeu").style.display = "none";

    // Affiche le message de félicitations géant
    document.getElementById("felicitations").classList.remove("hidden");

    console.log("Victoire ! 200 XP atteints !");
  }
}

// Appelée quand on clique sur "Gagner de l'XP" — ajoute 10 XP, toujours
function gainerXP() {
  xp += 10;
  console.log("XP actuel :", xp);
  afficherMessage("+10 XP !", "succes");
  mettreAJourAffichage();
  verifierNiveau();
}

// Appelée quand on clique sur "Étudier" — ajoute 5 XP mais rate 1 fois sur 3
function etudier() {
  // Math.random() renvoie un nombre entre 0 et 1
  // Il y a 1 chance sur 3 que ce nombre soit inférieur à 0.33
  const echec = Math.random() < 1 / 3;

  if (echec) {
    afficherMessage("Fatigue ! 😴 Aucun XP gagné.", "echec");
    console.log("Raté ! Pas d'XP cette fois.");
  } else {
    xp += 5;
    console.log("XP actuel :", xp);
    afficherMessage("+5 XP ! Bien étudié !", "succes");
    mettreAJourAffichage();
    verifierNiveau();
  }
}

// Attend que toute la page HTML soit chargée avant d'attacher les événements
document.addEventListener("DOMContentLoaded", function () {
  afficherBienvenue();

  // Associe chaque bouton à sa fonction
  document.getElementById("btn-xp").addEventListener("click", gainerXP);
  document.getElementById("btn-etudier").addEventListener("click", etudier);
});

const SCORE_OBJECTIF = 5;
const MESSAGE_DEPART = "Sélectionnez une option pour démarrer.";

const COUPS = {
  pierre: { icone: "✊", bat: "ciseaux" },
  feuille: { icone: "✋", bat: "pierre" },
  ciseaux: { icone: "✌️", bat: "feuille" },
};

const CLES_COUPS = Object.keys(COUPS);

// Éléments DOM
const choixButtons = Array.from(document.querySelectorAll(".btn-choix"));
const playerGestureEl = document.getElementById("geste-joueur");
const cpuGestureEl = document.getElementById("geste-ordi");
const statusEl = document.getElementById("message");
const playerScoreEl = document.getElementById("score-joueur");
const cpuScoreEl = document.getElementById("score-ordi");
const historyListEl = document.getElementById("historique");
const resetBtn = document.getElementById("btn-reset");

// État de la partie
const etat = {
  joueur: 0,
  ordi: 0,
  manches: 0,
};

function tirerCoupMachine() {
  const index = Math.floor(Math.random() * CLES_COUPS.length);
  return CLES_COUPS[index];
}

function evaluerManche(joueur, ordi) {
  if (joueur === ordi) return "egalite";
  return COUPS[joueur].bat === ordi ? "gagne" : "perdu";
}

function jouerAnimation(el, coup) {
  el.textContent = COUPS[coup].icone;
  el.classList.remove("anime");
  el.getBoundingClientRect();
  el.classList.add("anime");
}

function enregistrerHistorique(joueur, ordi, issue) {
  etat.manches += 1;
  const labels = { gagne: "Victoire", perdu: "Défaite", egalite: "Nul" };
  const item = document.createElement("li");
  item.textContent = `Manche ${etat.manches} : ${joueur} vs ${ordi} — ${labels[issue]}`;
  historyListEl.prepend(item);
}

function setChoixActifs(actif) {
  choixButtons.forEach((btn) => {
    btn.disabled = !actif;
  });
}

function traiterCoup(coupJoueur) {
  if (!COUPS[coupJoueur]) return;

  const coupOrdi = tirerCoupMachine();
  const issue = evaluerManche(coupJoueur, coupOrdi);

  jouerAnimation(playerGestureEl, coupJoueur);
  jouerAnimation(cpuGestureEl, coupOrdi);

  if (issue === "gagne") {
    etat.joueur += 1;
    statusEl.textContent = "Point marqué.";
  } else if (issue === "perdu") {
    etat.ordi += 1;
    statusEl.textContent = "Point pour la machine.";
  } else {
    statusEl.textContent = "Manche nulle.";
  }

  playerScoreEl.textContent = String(etat.joueur);
  cpuScoreEl.textContent = String(etat.ordi);
  enregistrerHistorique(coupJoueur, coupOrdi, issue);

  if (etat.joueur >= SCORE_OBJECTIF || etat.ordi >= SCORE_OBJECTIF) {
    statusEl.textContent =
      etat.joueur >= SCORE_OBJECTIF
        ? "Fin de partie : vous remportez la rencontre."
        : "Fin de partie : la machine remporte la rencontre.";
    setChoixActifs(false);
  }
}

function recommencerPartie() {
  etat.joueur = 0;
  etat.ordi = 0;
  etat.manches = 0;

  playerScoreEl.textContent = "0";
  cpuScoreEl.textContent = "0";
  playerGestureEl.textContent = "❔";
  cpuGestureEl.textContent = "❔";
  statusEl.textContent = MESSAGE_DEPART;
  historyListEl.replaceChildren();
  setChoixActifs(true);
}

choixButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    traiterCoup(btn.dataset.choix);
  });
});

resetBtn.addEventListener("click", recommencerPartie);

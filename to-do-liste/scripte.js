// Références DOM
const formTache = document.getElementById("form-tache");
const inputTache = document.getElementById("champ-tache");
const zoneErreur = document.getElementById("erreur");
const listeTaches = document.getElementById("liste");
const messageVide = document.getElementById("vide");
const texteCompteur = document.getElementById("compteur");
const filtresBtns = document.querySelectorAll(".filtre");

const CLE_STOCKAGE = "todo_liste_v1";

// État de l'application
let listeElements = [];
let filtreActuel = "toutes";

// Lecture / écriture localStorage
function enregistrerListe() {
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(listeElements));
}

function lireListe() {
  try {
    const brut = localStorage.getItem(CLE_STOCKAGE);
    if (brut) {
      const donnees = JSON.parse(brut);
      if (Array.isArray(donnees)) {
        listeElements = donnees;
      }
    }
  } catch (err) {
    listeElements = [];
  }
}

// Filtrage selon l'onglet actif
function getElementsFiltres() {
  return listeElements
    .map((element, index) => ({ element, index }))
    .filter(({ element }) => {
      if (filtreActuel === "actives") return !element.terminee;
      if (filtreActuel === "terminees") return element.terminee;
      return true;
    });
}

// Mise à jour du compteur
function majCompteur() {
  const restants = listeElements.filter((item) => !item.terminee).length;
  texteCompteur.textContent =
    restants === 1 ? "1 tâche restante" : `${restants} tâches restantes`;
}

// Construction d'un élément <li>
function fabriquerItem(item, indexOriginal) {
  const li = document.createElement("li");
  li.className = item.terminee ? "tache terminee" : "tache";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = Boolean(item.terminee);
  checkbox.setAttribute("aria-label", `Terminer : ${item.texte}`);
  checkbox.addEventListener("change", () => {
    listeElements[indexOriginal].terminee = checkbox.checked;
    enregistrerListe();
    rendu();
  });

  const libelle = document.createElement("span");
  libelle.className = "texte";
  libelle.textContent = item.texte;
  libelle.addEventListener("dblclick", () => {
    const saisie = window.prompt("Modifier la tâche :", item.texte);
    if (saisie === null) return;
    const nettoye = saisie.trim();
    if (!nettoye) return;
    listeElements[indexOriginal].texte = nettoye;
    enregistrerListe();
    rendu();
  });

  const btnSuppr = document.createElement("button");
  btnSuppr.type = "button";
  btnSuppr.className = "supprimer";
  btnSuppr.textContent = "✕";
  btnSuppr.setAttribute("aria-label", `Supprimer : ${item.texte}`);
  btnSuppr.addEventListener("click", () => {
    listeElements.splice(indexOriginal, 1);
    enregistrerListe();
    rendu();
  });

  li.append(checkbox, libelle, btnSuppr);
  return li;
}

// Rendu principal
function rendu() {
  const visibles = getElementsFiltres();
  const fragment = document.createDocumentFragment();

  visibles.forEach(({ element, index }) => {
    fragment.appendChild(fabriquerItem(element, index));
  });

  listeTaches.replaceChildren(fragment);
  messageVide.hidden = visibles.length > 0;
  majCompteur();
}

// Ajout d'une tâche
formTache.addEventListener("submit", (e) => {
  e.preventDefault();
  const valeur = inputTache.value.trim();

  if (!valeur) {
    zoneErreur.textContent = "Écrivez une tâche avant d'ajouter.";
    return;
  }

  zoneErreur.textContent = "";
  listeElements.push({ texte: valeur, terminee: false });
  inputTache.value = "";
  enregistrerListe();
  rendu();
});

// Gestion des filtres
filtresBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filtreActuel = btn.dataset.filtre || "toutes";
    filtresBtns.forEach((b) => b.classList.toggle("actif", b === btn));
    rendu();
  });
});

// Initialisation
lireListe();
rendu();

// Facteurs d'échelle par rapport à l'unité de référence (mètre ou kilogramme)
const ECHELLES = {
  longueur: {
    m: 1,
    km: 1000,
    cm: 0.01,
    mm: 0.001,
    mile: 1609.344,
  },
  masse: {
    kg: 1,
    g: 0.001,
    tonne: 1000,
    livre: 0.45359237,
  },
};

const UNITES_TEMPERATURE = ["°C", "°F", "K"];
const MESSAGE_ATTENTE = "Entrez une valeur pour afficher la conversion.";

// Références DOM
const catSelect = document.getElementById("categorie");
const valInput = document.getElementById("valeur");
const fromSelect = document.getElementById("unite-depart");
const toSelect = document.getElementById("unite-arrivee");
const swapBtn = document.getElementById("btn-inverser");
const errBox = document.getElementById("erreur");
const outputBox = document.getElementById("resultat");

function listeUnites(categorie) {
  if (categorie === "temperature") return UNITES_TEMPERATURE;
  return Object.keys(ECHELLES[categorie] || {});
}

// Peuple les deux listes déroulantes et sélectionne une cible différente par défaut
function chargerSelecteurs() {
  const options = listeUnites(catSelect.value);

  fromSelect.replaceChildren(...options.map((u) => new Option(u, u)));
  toSelect.replaceChildren(...options.map((u) => new Option(u, u)));

  toSelect.selectedIndex = options.length > 1 ? 1 : 0;
}

// Conversion thermique via le pivot Celsius
function versCelsius(val, unite) {
  if (unite === "°F") return ((val - 32) * 5) / 9;
  if (unite === "K") return val - 273.15;
  return val;
}

function depuisCelsius(celsius, unite) {
  if (unite === "°F") return (celsius * 9) / 5 + 32;
  if (unite === "K") return celsius + 273.15;
  return celsius;
}

function calculerConversion(val, categorie, depart, arrivee) {
  if (categorie === "temperature") {
    return depuisCelsius(versCelsius(val, depart), arrivee);
  }
  const table = ECHELLES[categorie];
  return (val * table[depart]) / table[arrivee];
}

function reinitialiserAffichage(messageErreur) {
  errBox.textContent = messageErreur;
  outputBox.textContent = MESSAGE_ATTENTE;
}

function mettreAJourResultat() {
  const normalise = valInput.value.trim().replace(",", ".");

  if (!normalise) {
    reinitialiserAffichage("Entrez une valeur à convertir.");
    return;
  }

  const nombre = Number(normalise);
  if (!Number.isFinite(nombre)) {
    reinitialiserAffichage("La valeur doit être un nombre.");
    return;
  }

  errBox.textContent = "";

  const categorie = catSelect.value;
  const depart = fromSelect.value;
  const arrivee = toSelect.value;
  const brut = calculerConversion(nombre, categorie, depart, arrivee);
  const arrondi = Math.round(brut * 10000) / 10000;

  outputBox.textContent = `${nombre} ${depart} = ${arrondi.toLocaleString("fr-FR")} ${arrivee}`;
}

// Événements
catSelect.addEventListener("change", () => {
  chargerSelecteurs();
  mettreAJourResultat();
});

[valInput, fromSelect, toSelect].forEach((el) => {
  el.addEventListener("input", mettreAJourResultat);
  el.addEventListener("change", mettreAJourResultat);
});

swapBtn.addEventListener("click", () => {
  [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
  mettreAJourResultat();
});

chargerSelecteurs();

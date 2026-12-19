// Références du menu de navigation
const menuToggleBtn = document.getElementById("btn-menu");
const navMenu = document.getElementById("menu");
const navLinks = Array.from(navMenu.querySelectorAll("a"));

// Références du formulaire de réservation
const bookingForm = document.getElementById("form-reservation");
const dateInput = document.getElementById("date");

const ERREUR_IDS = {
  nom: "erreur-nom",
  date: "erreur-date",
  personnes: "erreur-personnes",
};

function setMenuState(isOpen) {
  navMenu.classList.toggle("ouvert", isOpen);
  menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  menuToggleBtn.textContent = isOpen ? "✕" : "☰";
}

menuToggleBtn.addEventListener("click", () => {
  const nextState = !navMenu.classList.contains("ouvert");
  setMenuState(nextState);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuState(false));
});

// Date locale au format AAAA-MM-JJ (évite le décalage UTC de toISOString)
function getTodayLocalISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function writeMessage(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function validateBooking(values, minDate) {
  const messages = { nom: "", date: "", personnes: "" };

  if (!values.nom) {
    messages.nom = "Veuillez saisir un nom.";
  }

  if (!values.date) {
    messages.date = "Sélectionnez une date de visite.";
  } else if (values.date < minDate) {
    messages.date = "Choisissez une date à partir d'aujourd'hui.";
  }

  const count = Number(values.personnes);
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    messages.personnes = "Indiquez entre 1 et 20 personnes.";
  }

  return messages;
}

function initDateConstraint() {
  const today = getTodayLocalISO();
  dateInput.min = today;
  return today;
}

const minBookingDate = initDateConstraint();

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const values = {
    nom: bookingForm.elements.nom.value.trim(),
    date: dateInput.value,
    personnes: bookingForm.elements.personnes.value.trim(),
  };

  writeMessage("succes", "");

  const messages = validateBooking(values, minBookingDate);
  let hasError = false;

  Object.keys(ERREUR_IDS).forEach((key) => {
    const msg = messages[key];
    writeMessage(ERREUR_IDS[key], msg);
    if (msg) hasError = true;
  });

  if (!hasError) {
    writeMessage(
      "succes",
      `Demande enregistrée pour ${values.nom} : ${values.personnes} personne(s) le ${values.date}.`
    );
    bookingForm.reset();
  }
});

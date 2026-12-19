// Sélection des éléments utiles
const toggleThemeBtn = document.getElementById("btn-theme");
const scrollTopBtn = document.getElementById("btn-haut");
const skillBars = Array.from(document.querySelectorAll(".barre-remplie"));
const skillsSection = document.getElementById("competences");
const contactForm = document.getElementById("form-contact");

const CHAMPS_ERREUR = {
  nom: "erreur-nom",
  email: "erreur-email",
  message: "erreur-message",
};

let barsAnimated = false;

// Synchronise l'icône du bouton selon l'état du thème
function syncThemeIcon() {
  const isDark = document.body.classList.contains("sombre");
  toggleThemeBtn.textContent = isDark ? "☀️" : "🌙";
}

toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("sombre");
  syncThemeIcon();
});

// Retour fluide vers le haut
scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Remplissage progressif des jauges une seule fois
function revealSkills() {
  if (barsAnimated) return;

  for (const bar of skillBars) {
    const level = Number(bar.dataset.niveau) || 0;
    bar.style.width = `${level}%`;
  }
  barsAnimated = true;
}

// Gestion du défilement (bouton + déclenchement des compétences)
function handleScroll() {
  scrollTopBtn.classList.toggle("visible", window.scrollY > 300);

  if (!barsAnimated && skillsSection) {
    const offsetTop = skillsSection.getBoundingClientRect().top;
    if (offsetTop < window.innerHeight - 100) {
      revealSkills();
    }
  }
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll();

// Contrôle des champs du formulaire
function setFieldError(fieldKey, msg) {
  const target = document.getElementById(CHAMPS_ERREUR[fieldKey]);
  if (target) target.textContent = msg;
}

function isValidEmail(value) {
  const atIndex = value.indexOf("@");
  if (atIndex <= 0) return false;
  const dotIndex = value.indexOf(".", atIndex + 1);
  return dotIndex > atIndex + 1 && dotIndex < value.length - 1;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nom = contactForm.elements.nom.value.trim();
  const email = contactForm.elements.email.value.trim();
  const message = contactForm.elements.message.value.trim();
  const statusEl = document.getElementById("succes");

  Object.keys(CHAMPS_ERREUR).forEach((key) => setFieldError(key, ""));
  statusEl.textContent = "";

  const errors = [];

  if (!nom) {
    setFieldError("nom", "Veuillez renseigner votre nom.");
    errors.push("nom");
  }
  if (!isValidEmail(email)) {
    setFieldError("email", "Adresse e-mail invalide (exemple : prenom@domaine.com).");
    errors.push("email");
  }
  if (message.length < 10) {
    setFieldError("message", "Le message doit faire au moins 10 caractères.");
    errors.push("message");
  }

  if (errors.length === 0) {
    statusEl.textContent = `Merci ${nom}, votre demande a bien été prise en compte.`;
    contactForm.reset();
  }
});

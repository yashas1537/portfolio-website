// ===== Mobile menu toggle =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after clicking a link (mobile)
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Typing effect for the role =====
const roles = ["Software Engineer", "Frontend Developer", "Data Analyst"];
const typedRole = document.getElementById("typedRole");
let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = true;

function typeLoop() {
  const word = roles[roleIndex];
  typedRole.textContent = word.slice(0, charIndex);

  if (deleting) {
    charIndex--;
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      charIndex = 0;
    }
  } else {
    charIndex++;
    if (charIndex > roles[roleIndex].length) {
      deleting = true;
      setTimeout(typeLoop, 1500); // pause on the full word
      return;
    }
  }
  setTimeout(typeLoop, deleting ? 50 : 100);
}
setTimeout(typeLoop, 2000);

// ===== Highlight the nav link of the section on screen =====
const sections = document.querySelectorAll("section[id]");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
  backToTop.classList.toggle("show", window.scrollY > 500);
});

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Project filter =====
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    const type = button.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("hidden", type !== "all" && card.dataset.type !== type);
    });
  });
});

// ===== Contact form validation =====
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");

const rules = {
  name: (v) => {
    if (!v) return "Name is required.";
    if (!/^[A-Za-z ]{2,50}$/.test(v)) return "Use 2–50 letters only.";
    return "";
  },
  email: (v) => {
    if (!v) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "Enter a valid email address.";
    return "";
  },
  message: (v) => {
    if (!v) return "Message is required.";
    if (v.length < 10) return `Message must be at least 10 characters (${v.length}/10).`;
    return "";
  },
};

function validateField(input) {
  const error = rules[input.name](input.value.trim());
  const field = input.closest(".field");
  field.querySelector(".error").textContent = error;
  field.classList.toggle("invalid", Boolean(error));
  field.classList.toggle("valid", !error);
  return !error;
}

// Validate while the user types (after they leave a field once)
Object.keys(rules).forEach((name) => {
  const input = form.elements[name];
  input.addEventListener("blur", () => validateField(input));
  input.addEventListener("input", () => {
    if (input.closest(".field").classList.contains("invalid")) validateField(input);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMsg.textContent = "";
  const inputs = Object.keys(rules).map((name) => form.elements[name]);
  const allValid = inputs.map(validateField).every(Boolean);

  if (!allValid) {
    inputs.find((i) => i.closest(".field").classList.contains("invalid")).focus();
    return;
  }

  // No backend: open the user's email app with the message filled in
  const name = form.elements.name.value.trim();
  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`${form.elements.message.value.trim()}\n\nFrom: ${name} (${form.elements.email.value.trim()})`);
  window.location.href = `mailto:yashass1537@gmail.com?subject=${subject}&body=${body}`;

  successMsg.textContent = `Thanks, ${name}! Your email app should open to send the message.`;
  form.reset();
  form.querySelectorAll(".field").forEach((f) => f.classList.remove("valid", "invalid"));
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

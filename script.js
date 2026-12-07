// IMPORTANT: Replace these with your agency's real contact details.
const WHATSAPP_NUMBER = "923XXXXXXXXX"; // Pakistan format, digits only. Example: 923001234567
const CONTACT_EMAIL = "hello@example.com";

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappLink = document.getElementById("whatsappLink");
if (/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
  const message = encodeURIComponent("Hello Web Creator Agency! I would like to discuss a website project.");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
} else {
  whatsappLink.href = "#contact";
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js first.");
  });
}

const emailLink = document.getElementById("emailLink");
emailLink.textContent = CONTACT_EMAIL;
emailLink.href = `mailto:${CONTACT_EMAIL}`;

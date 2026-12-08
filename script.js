// IMPORTANT: Replace the placeholder below with your WhatsApp number.
 // Use country code + number, without +, spaces or dashes. Example for India: 919876543210
const WHATSAPP_NUMBER = "REPLACE_WITH_YOUR_NUMBER";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

function openWhatsApp(message) {
  if (WHATSAPP_NUMBER === "REPLACE_WITH_YOUR_NUMBER") {
    alert("Website demo: add your WhatsApp number in script.js before publishing the final version.");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".enquire-btn").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    document.getElementById("productChoice").value = product;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    document.getElementById("customerName").focus({ preventScroll: true });
  });
});

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const product = form.product.value;
  const message = form.message.value.trim();

  if (!name || !phone || !product) {
    document.getElementById("formStatus").textContent = "Please complete the required fields.";
    return;
  }

  const enquiry = `Hello SPURIA SPORTS!%0AName: ${name}%0APhone: ${phone}%0AInterested in: ${product}%0ARequirements: ${message || "Not specified"}`;
  openWhatsApp(decodeURIComponent(enquiry));
});

document.getElementById("year").textContent = new Date().getFullYear();

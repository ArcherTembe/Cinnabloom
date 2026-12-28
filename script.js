// ===== EDIT HERE =====
const WHATSAPP = "258000000000";   // your number: 258 + number, no spaces
const HERO_PHOTO = "";             // e.g. "photos/hero.jpg"
const MENU = [
  { name: "Canela & Acucar", description: "Cinnamon and sugar roll", price: "65 MT", photo: "photos/canela-acucar.jpg" },
  { name: "Classic",         description: "Soft classic cinnamon roll", price: "125 MT", photo: "photos/classic.jpg" },
  { name: "Oreo",            description: "Cinnamon roll with Oreo", price: "135 MT", photo: "photos/oreo.jpg" },
  { name: "Nutella",         description: "Cinnamon roll with Nutella", price: "185 MT", photo: "photos/nutella.jpg" },
  { name: "Apple",           description: "Cinnamon roll with apple", price: "185 MT", photo: "photos/apple.jpg" },
  { name: "Lotus",           description: "Cinnamon roll with Lotus", price: "200 MT", photo: "photos/lotus.jpg" }
];
// ===== END OF EDITING =====

const picture = (src, alt) => src ? `<img src="${src}" alt="${alt}">` : "Photo";
document.getElementById("list").innerHTML = MENU.map(m => `
  <article class="item">
    <div class="photo">${picture(m.photo, m.name)}</div>
    <h3>${m.name}</h3>
    <p>${m.description}</p>
    <p class="price">${m.price}</p>
  </article>`).join("");
if (HERO_PHOTO) document.getElementById("heroPhoto").innerHTML = picture(HERO_PHOTO, "Cinnabloom cinnamon rolls");
document.getElementById("whatsapp").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent("Hi Cinnabloom! I would like to order:");

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mainNav.classList.remove("is-open");
  });
});
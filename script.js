// ===== EDIT HERE =====
const WHATSAPP = "258873520310";
const TRANSLATIONS = {
  pt: {
    pageTitle: "Cinnabloom | Cinnamon rolls",
    brandHome: "Página inicial da Cinnabloom",
    logoAlt: "Cinnabloom - Feito com amor",
    cartOpenEmpty: "Abrir carrinho, vazio",
    cartOpenCount: count => `Abrir carrinho, ${count} ${count === 1 ? "artigo" : "artigos"}`,
    navLabel: "Navegação principal",
    navMenu: "Menu",
    navDonuts: "Donuts",
    navDonutsAria: "Donuts, em breve",
    comingSoon: "Em breve",
    navOrder: "Encomendar",
    switchLanguage: "Mudar para inglês",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    heroTitle: "Cinnamon rolls, macios no meio",
    heroDescription: "Rolos artesanais, acabados de fazer e preparados com muito carinho.",
    seeMenu: "Ver o menu",
    carouselLabel: "Fotografias dos rolos Cinnabloom",
    carouselRole: "carrossel",
    slideRole: "diapositivo",
    slideCount: (index, count) => `${index + 1} de ${count}`,
    carouselAlts: [
      "Rolos acabados de cobrir com creme, incluindo um rolo de Oreo",
      "Rolos de canela com Oreo numa caixa",
      "Um rolo de canela acabado de fazer com cobertura"
    ],
    previousPhoto: "Fotografia anterior",
    nextPhoto: "Fotografia seguinte",
    menuTitle: "Menu",
    mostOrdered: "Mais pedidos",
    quantity: "Qtd.",
    add: "Adicionar",
    addToCart: name => `Adicionar ${name} ao carrinho`,
    donutsTitle: "Donuts, em breve",
    donutsDescription: "Siga-nos no Instagram para saber quando chegam.",
    cartTitle: "O seu carrinho",
    cartSubtitle: "Reveja os seus rolos antes de encomendar.",
    closeCart: "Fechar carrinho",
    cartEmpty: "O carrinho está vazio. Escolha algo delicioso no menu.",
    total: "Total",
    each: "cada",
    cartQuantityLabel: name => `Quantidade de ${name} no carrinho`,
    remove: "Remover",
    removeItem: name => `Remover ${name} do carrinho`,
    sendOrder: "Enviar encomenda pelo WhatsApp",
    orderGreeting: "Olá, Cinnabloom! Gostaria de fazer esta encomenda:",
    added: name => `${name} adicionado ao carrinho.`,
    updated: name => `Quantidade de ${name} atualizada.`,
    removed: name => `${name} removido do carrinho.`,
    instagram: "Siga-nos no Instagram: @cinnabloom.mz"
  },
  en: {
    pageTitle: "Cinnabloom | Cinnamon rolls",
    brandHome: "Cinnabloom home",
    logoAlt: "Cinnabloom - Rolled with Love",
    cartOpenEmpty: "Open shopping cart, empty",
    cartOpenCount: count => `Open shopping cart, ${count} ${count === 1 ? "item" : "items"}`,
    navLabel: "Main navigation",
    navMenu: "Menu",
    navDonuts: "Donuts",
    navDonutsAria: "Donuts, coming soon",
    comingSoon: "Coming soon",
    navOrder: "Order",
    switchLanguage: "Switch to Portuguese",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    heroTitle: "Cinnamon rolls, soft in the middle",
    heroDescription: "Handmade rolls, freshly baked and made with a little extra love.",
    seeMenu: "See the menu",
    carouselLabel: "Photos of Cinnabloom rolls",
    carouselRole: "carousel",
    slideRole: "slide",
    slideCount: (index, count) => `${index + 1} of ${count}`,
    carouselAlts: [
      "Freshly iced cinnamon rolls, including an Oreo roll",
      "Oreo-topped cinnamon rolls in a box",
      "A freshly baked cinnamon roll with icing"
    ],
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    menuTitle: "Menu",
    mostOrdered: "Most ordered",
    quantity: "Qty",
    add: "Add",
    addToCart: name => `Add ${name} to cart`,
    donutsTitle: "Donuts, coming soon",
    donutsDescription: "Follow us on Instagram to hear when they arrive.",
    cartTitle: "Your cart",
    cartSubtitle: "Review your rolls before ordering.",
    closeCart: "Close shopping cart",
    cartEmpty: "Your cart is empty. Add something sweet from the menu.",
    total: "Total",
    each: "each",
    cartQuantityLabel: name => `Quantity of ${name} in your cart`,
    remove: "Remove",
    removeItem: name => `Remove ${name} from cart`,
    sendOrder: "Send order on WhatsApp",
    orderGreeting: "Hi Cinnabloom! I'd like to place this order:",
    added: name => `${name} added to your cart.`,
    updated: name => `${name} quantity updated.`,
    removed: name => `${name} removed from your cart.`,
    instagram: "Follow us on Instagram: @cinnabloom.mz"
  }
};
let currentLanguage = "pt";
const MENU = [
  { name: { pt: "Canela e Açúcar", en: "Cinnamon & Sugar" }, description: { pt: "Rolo de canela com açúcar", en: "Cinnamon and sugar roll" }, price: 65, photo: "photos/canela-acucar.jpg" },
  { name: { pt: "Clássico", en: "Classic" }, description: { pt: "Rolo clássico de canela", en: "Soft classic cinnamon roll" }, price: 125, photo: "photos/classic.jpg" },
  { name: { pt: "Oreo", en: "Oreo" }, description: { pt: "Rolo de canela com Oreo", en: "Cinnamon roll with Oreo" }, price: 135, photo: "photos/oreo.jpg", mostOrdered: true },
  { name: { pt: "Nutella", en: "Nutella" }, description: { pt: "Rolo de canela com Nutella", en: "Cinnamon roll with Nutella" }, price: 185, photo: "photos/nutella.jpg", mostOrdered: true },
  { name: { pt: "Maçã", en: "Apple" }, description: { pt: "Rolo de canela com maçã", en: "Cinnamon roll with apple" }, price: 185, photo: "photos/apple.jpg" },
  { name: { pt: "Lotus", en: "Lotus" }, description: { pt: "Rolo de canela com Lotus", en: "Cinnamon roll with Lotus" }, price: 200, photo: "photos/lotus.jpg" }
];
// ===== END OF EDITING =====

const copy = () => TRANSLATIONS[currentLanguage];
const productName = product => product.name[currentLanguage];
const formatPrice = amount => `${amount.toLocaleString(currentLanguage === "pt" ? "pt-MZ" : "en-US")} MT`;
const cart = new Map();
let cartStatusMessage = null;

function renderMenu() {
  const selectedQuantities = MENU.map((_, index) => {
    const input = document.getElementById(`quantity-${index}`);
    return input ? input.value : "1";
  });

  document.getElementById("list").innerHTML = MENU.map((product, index) => {
    const name = productName(product);
    return `
      <article class="item">
        ${product.mostOrdered ? `<span class="popular-badge">${copy().mostOrdered}</span>` : ""}
        <div class="photo"><img src="${product.photo}" alt="${name}" loading="lazy"></div>
        <h3>${name}</h3>
        <p>${product.description[currentLanguage]}</p>
        <p class="price">${formatPrice(product.price)}</p>
        <div class="purchase">
          <label class="quantity-control" for="quantity-${index}">
            ${copy().quantity}
            <input id="quantity-${index}" type="number" min="1" step="1" value="${selectedQuantities[index]}" inputmode="numeric">
          </label>
          <button class="add-to-cart" type="button" data-product="${index}" aria-label="${copy().addToCart(name)}">${copy().add}</button>
        </div>
      </article>`;
  }).join("");
}

renderMenu();

const carousel = document.getElementById("heroPhoto");
const carouselTrack = document.getElementById("carouselTrack");
const carouselSlides = Array.from(carouselTrack.children);
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeSlide = 0;
let carouselTimer;
let scrollRestartTimer;

function showSlide(index) {
  activeSlide = (index + carouselSlides.length) % carouselSlides.length;
  carouselTrack.scrollTo({
    left: activeSlide * carouselTrack.clientWidth,
    behavior: prefersReducedMotion.matches ? "auto" : "smooth"
  });
}

function stopCarousel() {
  window.clearInterval(carouselTimer);
  carouselTimer = undefined;
}

function startCarousel() {
  stopCarousel();
  if (prefersReducedMotion.matches
      || document.hidden
      || carousel.matches(":hover")
      || carousel.contains(document.activeElement)) return;

  carouselTimer = window.setInterval(() => showSlide(activeSlide + 1), 5000);
}

carouselTrack.addEventListener("scroll", () => {
  activeSlide = Math.round(carouselTrack.scrollLeft / carouselTrack.clientWidth);
  stopCarousel();
  window.clearTimeout(scrollRestartTimer);
  scrollRestartTimer = window.setTimeout(startCarousel, 1000);
}, { passive: true });

document.querySelector(".carousel-previous").addEventListener("click", () => {
  showSlide(activeSlide - 1);
  startCarousel();
});
document.querySelector(".carousel-next").addEventListener("click", () => {
  showSlide(activeSlide + 1);
  startCarousel();
});
carousel.addEventListener("mouseenter", stopCarousel);
carousel.addEventListener("mouseleave", startCarousel);
carousel.addEventListener("focusin", stopCarousel);
carousel.addEventListener("focusout", event => {
  if (!carousel.contains(event.relatedTarget)) startCarousel();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopCarousel();
  else startCarousel();
});
startCarousel();

const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartTotal = document.getElementById("cart-total");
const cartStatus = document.getElementById("cart-status");
const whatsapp = document.getElementById("whatsapp");
const cartCount = document.getElementById("cart-count");
const cartToggle = document.querySelector(".cart-toggle");
const cartDialog = document.getElementById("cart-dialog");

function renderCart() {
  const language = copy();
  let total = 0;
  let itemCount = 0;
  const rows = [];
  const orderLines = [language.orderGreeting];

  cart.forEach((quantity, productIndex) => {
    const product = MENU[productIndex];
    const name = productName(product);
    const lineTotal = product.price * quantity;
    total += lineTotal;
    itemCount += quantity;
    rows.push(`
      <div class="cart-row">
        <div class="cart-product">
          <strong>${name}</strong>
          <span>${formatPrice(product.price)} ${language.each}</span>
        </div>
        <label class="cart-quantity-control">
          ${language.quantity}
          <input class="cart-quantity" type="number" min="1" step="1" value="${quantity}" inputmode="numeric" data-product="${productIndex}" aria-label="${language.cartQuantityLabel(name)}">
        </label>
        <strong class="cart-line-total">${formatPrice(lineTotal)}</strong>
        <button class="remove-item" type="button" data-remove="${productIndex}" aria-label="${language.removeItem(name)}">${language.remove}</button>
      </div>`);
    orderLines.push(`- ${name} x${quantity} (${formatPrice(product.price)} ${language.each}): ${formatPrice(lineTotal)}`);
  });

  cartItems.innerHTML = rows.join("");
  cartEmpty.hidden = cart.size > 0;
  cartTotal.textContent = formatPrice(total);
  cartCount.textContent = String(itemCount);
  cartToggle.setAttribute("aria-label", itemCount ? language.cartOpenCount(itemCount) : language.cartOpenEmpty);
  if (cart.size === 0) cartStatusMessage = null;
  cartStatus.textContent = cartStatusMessage
    ? language[cartStatusMessage.key](productName(MENU[cartStatusMessage.productIndex]))
    : "";

  if (cart.size > 0) {
    orderLines.push(`Total: ${formatPrice(total)}`);
    whatsapp.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(orderLines.join("\n"))}`;
    whatsapp.classList.remove("is-disabled");
    whatsapp.setAttribute("aria-disabled", "false");
  } else {
    whatsapp.href = "#";
    whatsapp.classList.add("is-disabled");
    whatsapp.setAttribute("aria-disabled", "true");
  }
}

renderCart();

document.getElementById("list").addEventListener("click", event => {
  const button = event.target.closest(".add-to-cart");
  if (!button) return;

  const productIndex = Number(button.dataset.product);
  const quantityInput = document.getElementById(`quantity-${productIndex}`);
  const quantity = Number(quantityInput.value);
  if (!quantityInput.checkValidity() || !Number.isSafeInteger(quantity) || quantity < 1) {
    quantityInput.reportValidity();
    return;
  }

  cart.set(productIndex, (cart.get(productIndex) || 0) + quantity);
  quantityInput.value = "1";
  cartStatusMessage = { key: "added", productIndex };
  renderCart();
});

cartItems.addEventListener("change", event => {
  if (!event.target.matches(".cart-quantity")) return;
  const input = event.target;
  const productIndex = Number(input.dataset.product);
  const quantity = Number(input.value);

  if (!input.checkValidity() || !Number.isSafeInteger(quantity) || quantity < 1) {
    input.reportValidity();
    input.value = String(cart.get(productIndex));
    return;
  }

  cart.set(productIndex, quantity);
  cartStatusMessage = { key: "updated", productIndex };
  renderCart();
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  const productIndex = Number(button.dataset.remove);
  cart.delete(productIndex);
  cartStatusMessage = { key: "removed", productIndex };
  renderCart();
});

whatsapp.addEventListener("click", event => {
  if (cart.size === 0) event.preventDefault();
});

cartToggle.addEventListener("click", () => cartDialog.showModal());
document.querySelector(".cart-close").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", event => {
  if (event.target === cartDialog) cartDialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");
const languageToggle = document.querySelector(".language-toggle");

function applyLanguage(language) {
  currentLanguage = language;
  const strings = copy();
  document.documentElement.lang = language;
  document.title = strings.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = strings[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
    element.setAttribute("aria-label", strings[element.dataset.i18nAriaLabel]);
  });
  document.querySelectorAll("[data-i18n-aria-roledescription]").forEach(element => {
    element.setAttribute("aria-roledescription", strings[element.dataset.i18nAriaRoledescription]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    element.alt = strings[element.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-carousel-image]").forEach(element => {
    element.alt = strings.carouselAlts[Number(element.dataset.carouselImage)];
  });
  document.querySelectorAll(".carousel-slide").forEach((slide, index) => {
    slide.setAttribute("aria-label", strings.slideCount(index, carouselSlides.length));
  });

  languageToggle.textContent = language === "pt" ? "EN" : "PT";
  languageToggle.setAttribute("aria-label", strings.switchLanguage);
  languageToggle.setAttribute("aria-pressed", String(language === "en"));
  const isMenuOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-label", isMenuOpen ? strings.closeMenu : strings.openMenu);
  renderMenu();
  renderCart();
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "pt" ? "en" : "pt");
});
applyLanguage("pt");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? copy().openMenu : copy().closeMenu);
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", event => {
    if (link.hasAttribute("data-open-cart")) {
      event.preventDefault();
      cartDialog.showModal();
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", copy().openMenu);
      mainNav.classList.remove("is-open");
      return;
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", copy().openMenu);
    mainNav.classList.remove("is-open");
  });
});
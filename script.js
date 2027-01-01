const phone = "918208986464";
const whatsappBase = `https://wa.me/${phone}?text=`;
const formatter = new Intl.NumberFormat("en-IN");

const products = [
  ...[
    ["Mava Ice Cream", "मावा फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Kesar Ice Cream", "केशर फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Mango Ice Cream", "आंबा फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Pista Ice Cream", "पिस्ता फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Chocolate Ice Cream", "चॉकलेट फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Vanilla Ice Cream", "व्हॅनिला फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Strawberry Ice Cream", "स्ट्रॉबेरी फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Pineapple Ice Cream", "अननस फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
    ["Butterscotch Ice Cream", "बटरस्कॉच फ्लेवरचे थंडगार, मलईदार आईस्क्रीम."],
  ].map(([name, description]) => ({
    name,
    description,
    price: 25,
    category: "ice-cream",
  })),
  ...[
    ["Mava Mastani", "मावा मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 70],
    ["Kesar Mastani", "केशर मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Mango Mastani", "आंबा मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Pista Mastani", "पिस्ता मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Chocolate Mastani", "चॉकलेट मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Special Mastani", "स्पेशल मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Strawberry Mastani", "स्ट्रॉबेरी मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Pineapple Mastani", "अननस मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
    ["Butterscotch Mastani", "बटरस्कॉच मस्तानी – आईसक्रीम, सुकामेवा व दुधाची खास चव.", 80],
  ].map(([name, description, price]) => ({
    name,
    description,
    price,
    category: "mastani",
  })),
  ...[
    ["Plain Lassi", "साधी लस्सी – घट्ट, गोड आणि गारेगार.", 40],
    ["Special Lassi", "स्पेशल लस्सी – घट्ट, गोड आणि गारेगार.", 45],
    ["Pista Lassi", "पिस्ता लस्सी – घट्ट, गोड आणि गारेगार.", 45],
    ["Kesar Lassi", "केशर लस्सी – घट्ट, गोड आणि गारेगार.", 45],
    ["Mango Lassi", "आंबा लस्सी – घट्ट, गोड आणि गारेगार.", 45],
  ].map(([name, description, price]) => ({
    name,
    description,
    price,
    category: "lassi",
  })),
  ...[
    ["Rose Milk Shake", "गुलाब मिल्कशेक – थंडगार व ताजा.", 40],
    ["Pista Shake", "पिस्ता मिल्कशेक – थंडगार व ताजा.", 40],
    ["Kesar Shake", "केशर मिल्कशेक – थंडगार व ताजा.", 40],
    ["Mango Shake", "आंबा मिल्कशेक – थंडगार व ताजा.", 70],
  ].map(([name, description, price]) => ({
    name,
    description,
    price,
    category: "shake",
  })),
  ...["Coca-Cola", "Thums Up", "Sprite", "Mirinda", "Frooti", "Maaza", "Limca", "Fanta"].map(
    (name) => ({
      name,
      description: `थंडगार ${name} – ताजेतवाने करणारे.`,
      price: null,
      category: "cold-drink",
    }),
  ),
  {
    name: "Ice Cream Cones",
    description: "विविध फ्लेवर्सचे कोन.",
    price: null,
    category: "cone",
  },
];

const categoryDetails = [
  { id: "mastani", title: "मस्तानी", subtitle: "Mastani" },
  { id: "ice-cream", title: "आईस्क्रीम", subtitle: "Ice Cream" },
  { id: "lassi", title: "लस्सी", subtitle: "Lassi" },
  { id: "shake", title: "मिल्कशेक", subtitle: "Milkshakes" },
  { id: "cold-drink", title: "कोल्ड ड्रिंक्स", subtitle: "Cold Drinks" },
  { id: "cone", title: "आईस्क्रीम कोन", subtitle: "Ice Cream Cones" },
];

const masthead = document.querySelector(".masthead");
const hero = document.querySelector(".hero");
const heroPhoto = document.querySelector(".hero-photo");
const heroGhost = document.querySelector(".hero-ghost");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");
const searchInput = document.querySelector("#menu-search");
const productSections = document.querySelector("#product-sections");
const menuStatus = document.querySelector(".menu-status");
const cartButton = document.querySelector(".cart-button");
const cartPanel = document.querySelector(".cart-panel");
const cartBackdrop = document.querySelector(".cart-backdrop");
const cartItemsElement = document.querySelector(".cart-items");
const cartEmpty = document.querySelector(".cart-empty");
const cartCountElement = document.querySelector(".cart-count");
const cartTotalElement = document.querySelector(".cart-total");
const cartSubtotalElement = document.querySelector(".cart-subtotal strong");
const whatsappOrder = document.querySelector(".whatsapp-order");

const cart = new Map();
let activeCategory = "all";
let lastFocusedElement = null;

function priceText(value) {
  return `₹${formatter.format(value)}`;
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function inquiryUrl(productName) {
  const text = `नमस्कार, ${productName} ची किंमत कळेल का?`;
  return `${whatsappBase}${encodeURIComponent(text)}`;
}

function createProductCard(product) {
  const card = createElement("article", "product-card");
  card.dataset.category = product.category;
  card.dataset.search = `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase("mr");

  const imageWrap = createElement(
    "div",
    product.category === "cone" ? "product-image no-photo" : "product-image",
  );
  if (product.category === "cone") {
    imageWrap.append(createElement("span", "", "फोटो उपलब्ध नाही"));
  } else {
    const image = document.createElement("img");
    const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    image.src = `./assets/${slug}.jpg`;
    image.alt = product.name;
    image.width = 800;
    image.height = 600;
    image.loading = "lazy";
    image.decoding = "async";
    imageWrap.append(image);
  }

  const content = createElement("div", "product-info");
  content.append(createElement("h3", "product-name", product.name));
  content.append(createElement("p", "product-description", product.description));
  content.append(
    createElement(
      "p",
      "product-price",
      product.price === null ? "किंमत दुकानात विचारा" : priceText(product.price),
    ),
  );

  if (product.price === null) {
    const askLink = createElement("a", "product-add inquiry");
    askLink.href = inquiryUrl(product.name);
    askLink.target = "_blank";
    askLink.rel = "noopener noreferrer";
    askLink.append(createElement("span", "", "WhatsApp वर किंमत विचारा"));
    askLink.append(createElement("span", "", "↗"));
    content.append(askLink);
  } else {
    const addButton = createElement("button", "product-add");
    addButton.type = "button";
    addButton.dataset.addProduct = product.name;
    addButton.setAttribute("aria-label", `${product.name} कार्टमध्ये टाका`);
    addButton.append(createElement("span", "", "कार्टमध्ये टाका"));
    addButton.append(createElement("span", "", "+"));
    content.append(addButton);
  }

  card.append(imageWrap, content);
  return card;
}

function renderMenu() {
  const fragment = document.createDocumentFragment();
  const searchText = searchInput.value.trim().toLocaleLowerCase("mr");
  let visibleCount = 0;

  categoryDetails.forEach((category) => {
    const matchingProducts = products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const searchable = `${product.name} ${product.description} ${category.title} ${category.subtitle}`.toLocaleLowerCase("mr");
      return (
        product.category === category.id &&
        matchesCategory &&
        (!searchText || searchable.includes(searchText))
      );
    });

    if (!matchingProducts.length) return;
    visibleCount += matchingProducts.length;

    const section = createElement("section", "product-section");
    section.dataset.section = category.id;
    section.setAttribute("aria-labelledby", `heading-${category.id}`);

    const heading = createElement("h3", "product-section-heading");
    heading.id = `heading-${category.id}`;
    heading.append(document.createTextNode(category.title));
    heading.append(createElement("span", "", category.subtitle));

    const grid = createElement("div", "product-grid");
    matchingProducts.forEach((product) => grid.append(createProductCard(product)));
    section.append(heading, grid);
    fragment.append(section);
  });

  productSections.replaceChildren(fragment);
  menuStatus.textContent = visibleCount
    ? `${formatter.format(visibleCount)} पदार्थ`
    : "या शोधासाठी पदार्थ सापडला नाही. दुसरे नाव शोधून पाहा.";
}

function updateCart() {
  const fragment = document.createDocumentFragment();
  let count = 0;
  let total = 0;

  cart.forEach((quantity, name) => {
    const product = products.find((item) => item.name === name);
    if (!product) return;
    count += quantity;
    total += product.price * quantity;

    const line = createElement("article", "cart-line");
    line.append(createElement("h3", "", product.name));
    line.append(createElement("span", "cart-line-price", priceText(product.price * quantity)));

    const controls = createElement("div", "cart-line-controls");
    const minus = createElement("button", "", "−");
    minus.type = "button";
    minus.dataset.cartAction = "decrease";
    minus.dataset.product = product.name;
    minus.setAttribute("aria-label", `${product.name} संख्या कमी करा`);

    const quantityOutput = createElement("output", "", formatter.format(quantity));
    quantityOutput.setAttribute("aria-label", "संख्या");

    const plus = createElement("button", "", "+");
    plus.type = "button";
    plus.dataset.cartAction = "increase";
    plus.dataset.product = product.name;
    plus.setAttribute("aria-label", `${product.name} संख्या वाढवा`);

    const remove = createElement("button", "cart-remove", "काढून टाका");
    remove.type = "button";
    remove.dataset.cartAction = "remove";
    remove.dataset.product = product.name;

    controls.append(minus, quantityOutput, plus, remove);
    line.append(controls);
    fragment.append(line);
  });

  cartItemsElement.replaceChildren(fragment);
  cartEmpty.hidden = count > 0;
  cartCountElement.textContent = formatter.format(count);
  cartTotalElement.textContent = priceText(total);
  cartSubtotalElement.textContent = priceText(total);

  const hasItems = count > 0;
  whatsappOrder.setAttribute("aria-disabled", String(!hasItems));
  whatsappOrder.href = hasItems ? `${whatsappBase}${encodeURIComponent(orderMessage())}` : "#";
}

function orderMessage() {
  const lines = ["नमस्कार, मला ही ऑर्डर द्यायची आहे:"];
  let total = 0;

  cart.forEach((quantity, name) => {
    const product = products.find((item) => item.name === name);
    if (!product) return;
    total += product.price * quantity;
    lines.push(`${name} × ${quantity} — ${priceText(product.price * quantity)}`);
  });
  lines.push(`एकूण: ${priceText(total)}`);
  lines.push("कृपया ऑर्डरची पुष्टी करा.");
  return lines.join("\n");
}

function openCart() {
  lastFocusedElement = document.activeElement;
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
  requestAnimationFrame(() => cartBackdrop.classList.add("visible"));
  document.body.style.overflow = "hidden";
  cartPanel.querySelector(".cart-close").focus();
}

function closeCart() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  cartBackdrop.classList.remove("visible");
  document.body.style.overflow = "";
  window.setTimeout(() => {
    if (!cartPanel.classList.contains("open")) cartBackdrop.hidden = true;
  }, 240);
  if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
}

function updateScrollEffects() {
  masthead.classList.toggle("scrolled", window.scrollY > 24);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const bounds = hero.getBoundingClientRect();
  if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
  const progress = Math.min(1, Math.max(0, -bounds.top / bounds.height));
  heroPhoto.style.transform = `scale(${1 + progress * 0.12})`;
  heroGhost.style.transform = `translateY(-50%) scale(${1 + progress * 0.12})`;
}

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    document.querySelectorAll(".category-button").forEach((categoryButton) => {
      const isSelected = categoryButton === button;
      categoryButton.classList.toggle("selected", isSelected);
      categoryButton.setAttribute("aria-pressed", String(isSelected));
    });
    renderMenu();
  });
});

document.querySelector(".cold-drink-feature").addEventListener("click", () => {
  document.querySelector('[data-category="cold-drink"]').click();
  document.querySelector("#product-sections").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
});

searchInput.addEventListener("input", renderMenu);

productSections.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add-product]");
  if (!button) return;
  const product = products.find((item) => item.name === button.dataset.addProduct);
  if (!product) return;
  cart.set(product.name, (cart.get(product.name) || 0) + 1);
  updateCart();
  menuStatus.textContent = `${product.name} कार्टमध्ये जोडले.`;
});

cartButton.addEventListener("click", openCart);
document.querySelector(".cart-close").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

cartItemsElement.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;

  const name = button.dataset.product;
  const currentQuantity = cart.get(name);
  if (!currentQuantity) return;

  if (button.dataset.cartAction === "remove" || (button.dataset.cartAction === "decrease" && currentQuantity === 1)) {
    cart.delete(name);
  } else if (button.dataset.cartAction === "decrease") {
    cart.set(name, currentQuantity - 1);
  } else if (button.dataset.cartAction === "increase") {
    cart.set(name, currentQuantity + 1);
  }
  updateCart();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (cartPanel.classList.contains("open")) closeCart();
    if (!mobileNav.hidden) {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  }

  if (event.key === "Tab" && cartPanel.classList.contains("open")) {
    const focusable = [...cartPanel.querySelectorAll("button:not(:disabled), a[href]:not([aria-disabled='true'])")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

menuToggle.addEventListener("click", () => {
  const shouldOpen = mobileNav.hidden;
  mobileNav.hidden = !shouldOpen;
  menuToggle.setAttribute("aria-expanded", String(shouldOpen));
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", updateScrollEffects, { passive: true });
window.addEventListener("resize", updateScrollEffects);
document.querySelector("#year").textContent = String(new Date().getFullYear());

renderMenu();
updateCart();
updateScrollEffects();

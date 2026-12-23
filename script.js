// ===== PRODUCTS: add, remove or edit lines here =====
// [name, plant part, image file inside the images folder]
const products = [
  ["Patchouli oil", "Leaf", "https://www.aromaatsiri.com/images/products/nilam.jpg"],
  ["Lemongrass oil", "Grass", "https://www.aromaatsiri.com/images/products/serehdapur.jpg"],
  ["Citronella oil Java", "Grass", "https://www.aromaatsiri.com/images/products/citronella.jpg"],
  ["Clove oil", "Spice", "https://www.aromaatsiri.com/images/products/p-004.jpg"],
  ["Cananga oil", "Flower", "https://www.aromaatsiri.com/images/products/p-08-Cananga.jpg"],
  ["Vetiver oil", "Root", "https://www.aromaatsiri.com/images/products/p-006.jpg"],
  ["Cajuput oil", "Leaf", "https://www.aromaatsiri.com/images/products/p-008.jpg"],
  ["Cinnamon bark oil", "Bark", ""],
  ["Nutmeg & mace oil", "Spice", ""],
  ["Massoia bark oil", "Bark", ""]
];

const list = document.getElementById("productList");
const filters = document.getElementById("filters");

function showProducts(part) {
  list.innerHTML = products
    .filter(p => part === "All" || p[1] === part)
    .map(p => `<article><div class="photo tall" style="background-image:url('${p[2]}')"></div><h3>${p[0]}</h3><p>${p[1]}</p></article>`)
    .join("");
  [...filters.children].forEach(b => b.classList.toggle("active", b.textContent === part));
}

["All", ...new Set(products.map(p => p[1]))].forEach(part => {
  const button = document.createElement("button");
  button.textContent = part;
  button.onclick = () => showProducts(part);
  filters.appendChild(button);
});
showProducts("All");

// ===== MENU =====
const header = document.getElementById("header");
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  header.classList.toggle("solid", open || scrollY > 50);
}
menuBtn.onclick = () => setMenu(!nav.classList.contains("open"));
nav.onclick = () => setMenu(false);
addEventListener("scroll", () => header.classList.toggle("solid", scrollY > 50 || nav.classList.contains("open")));

// ===== COUNTING NUMBERS =====
const watcher = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  const el = entry.target, end = Number(el.dataset.count);
  let step = 0;
  const timer = setInterval(() => {
    el.textContent = Math.round(end * ++step / 40);
    if (step === 40) clearInterval(timer);
  }, 30);
  watcher.unobserve(el);
}));
document.querySelectorAll("[data-count]").forEach(el => watcher.observe(el));

// ===== CONTACT FORM (opens the visitor's email app) =====
const MY_EMAIL = "info@aromaatsiri.com";
document.getElementById("contactForm").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\n${f.get("name")} (${f.get("email")})`;
  location.href = `mailto:${MY_EMAIL}?subject=Website enquiry&body=${encodeURIComponent(body)}`;
};

document.getElementById("year").textContent = new Date().getFullYear();

const MENU_ITEMS = [
  {
    name: "Hot Honey Wings",
    price: 14,
    category: "starters",
    description: "Crispy wings tossed in house hot honey glaze with cooling ranch.",
    tag: "Spicy"
  },
  {
    name: "Loaded Mac & Cheese",
    price: 16,
    category: "mains",
    description: "Three-cheese mac topped with crispy chicken bites and scallions.",
    tag: "Comfort"
  },
  {
    name: "Midtown Burger",
    price: 17,
    category: "mains",
    description: "Smash patty, caramelized onions, special sauce, and brioche bun.",
    tag: "House favorite"
  },
  {
    name: "Peach Cobbler Jar",
    price: 9,
    category: "desserts",
    description: "Warm spiced peaches with buttery crumble and vanilla ice cream.",
    tag: "Georgia classic"
  },
  {
    name: "Sweet Tea Lemonade",
    price: 5,
    category: "drinks",
    description: "Half-and-half sweet tea and lemonade over crushed ice.",
    tag: "Non-alcoholic"
  },
  {
    name: "Late Night Fries",
    price: 8,
    category: "starters",
    description: "Crispy fries with garlic aioli and chilli oil drizzle.",
    tag: "Shareable"
  }
];

const menuGrid = document.getElementById("menu-grid");
const filterButtons = document.querySelectorAll(".pill");

function renderMenu(category = "all") {
  menuGrid.innerHTML = "";
  const items =
    category === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === category);

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <div class="menu-card-header">
        <h3>${item.name}</h3>
        <div class="menu-price">$${item.price.toFixed(2)}</div>
      </div>
      <p class="menu-desc">${item.description}</p>
      <span class="menu-tag">${item.tag}</span>
    `;
    menuGrid.appendChild(card);
  });
}

filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderMenu(btn.dataset.category);
  })
);

renderMenu();

const resForm = document.getElementById("res-form");
const resSuccess = document.getElementById("res-success");

resForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const formData = new FormData(resForm);
  const reservation = Object.fromEntries(formData.entries());
  reservation.createdAt = new Date().toISOString();

  const existing = JSON.parse(localStorage.getItem("collins_reservations") || "[]");
  existing.push(reservation);
  localStorage.setItem("collins_reservations", JSON.stringify(existing));

  resSuccess.hidden = false;
  resForm.reset();
  setTimeout(() => (resSuccess.hidden = true), 3500);
});

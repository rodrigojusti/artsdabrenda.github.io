const products = [
  {
    name: "Agenda Flor de Lótus",
    type: "agendas",
    desc: "Capa dura texturizada, interior com divisórias mensais e papel creme 120g.",
    price: "R$ 175",
    image: "https://images.unsplash.com/photo-1503342394128-c104d1e9cbdc?auto=format&fit=crop&w=1200&q=80",
    tags: ["encadernação artesanal", "tamanho A5"],
  },
  {
    name: "Kit Pastas Encantos",
    type: "pastas",
    desc: "Pastas com bolso interno e fechamento com botão de pressão, detalhadas em relevo.",
    price: "R$ 220",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
    tags: ["bolso interno", "perfect binding"],
  },
  {
    name: "Adesivos Botânicos",
    type: "adesivos",
    desc: "Folha com 32 adesivos vinílicos para planners, envelopes e letters.",
    price: "R$ 68",
    image: "https://images.unsplash.com/photo-1453133451515-5ff7c1c41cf0?auto=format&fit=crop&w=1200&q=80",
    tags: ["resistentes à água", "cores suaves"],
  },
  {
    name: "Papel de Carta Aurora",
    type: "papel_de_carta",
    desc: "Conjunto com 10 folhas A5 e envelope, impressas em aquarela personalizada.",
    price: "R$ 95",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    tags: ["envelope incluso", "papel 180g"],
  },
  {
    name: "Agenda Minimalista",
    type: "agendas",
    desc: "Capa em tecido linho, marcadores de página e bolso traseiro.",
    price: "R$ 160",
    image: "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=1200&q=80",
    tags: ["linho natural", "paginação semanal"],
  },
  {
    name: "Pastas Doce Alvo",
    type: "pastas",
    desc: "Trio de pastas com ilhoses dourados, perfeita para coleções e arquivos.",
    price: "R$ 210",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80",
    tags: ["detalhes dourados", "tira ajustável"],
  },
];

const grid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".hero__actions button");

function createCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.innerHTML = `
    <img src="${product.image}" alt="Foto de ${product.name}" loading="lazy" />
    <h3>${product.name}</h3>
    <p>${product.desc}</p>
    <div class="tags">
      ${product.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
    </div>
  `;
  return card;
}

function renderGrid(filter = "todos") {
  grid.innerHTML = "";
  const filtered = filter === "todos" ? products : products.filter((item) => item.type === filter);
  filtered.forEach((product) => grid.appendChild(createCard(product)));
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => entry.target.classList.toggle("is-visible", entry.isIntersecting)),
    { threshold: 0.25 }
  );
  grid.querySelectorAll(".product-card").forEach((card) => observer.observe(card));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("is-active"));
    button.classList.add("is-active");
    renderGrid(button.getAttribute("data-filter"));
  });
});

renderGrid();

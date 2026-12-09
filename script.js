// Barbearia Vision - JavaScript

const servicos = [
  { nome: "Mid Fade", preco: "R$ 55", categoria: "cabelo", descricao: "Fade médio moderno" },
  { nome: "Low Fade", preco: "R$ 50", categoria: "cabelo", descricao: "Fade baixo discreto" },
  { nome: "Nevou", preco: "R$ 60", categoria: "cabelo", descricao: "Corte texturizado único" },
  { nome: "Luzes", preco: "R$ 120", categoria: "cabelo", descricao: "Iluminação com luzes" },
  { nome: "Barba Completa", preco: "R$ 35", categoria: "barba", descricao: "Aparar e modelar a barba" },
  { nome: "Barba + Desenho", preco: "R$ 45", categoria: "barba", descricao: "Barba com desenho personalizado" },
  { nome: "Combo Cabelo + Barba", preco: "R$ 80", categoria: "combos", descricao: "Corte completo + barba", promo: "R$ 70" },
  { nome: "Combo Completo", preco: "R$ 95", categoria: "combos", descricao: "Cabelo + Barba + Sobrancelha" }
];

function renderServicos(filtro = "todos") {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  const filtrados = filtro === "todos" 
    ? servicos 
    : servicos.filter(s => s.categoria === filtro);

  grid.innerHTML = filtrados.map(s => `
    <div class="service-card">
      <h3>${s.nome}</h3>
      <p>${s.descricao}</p>
      ${s.promo 
        ? `<p class="price"><span class="old-price">${s.preco}</span> ${s.promo}</p>` 
        : `<p class="price">${s.preco}</p>`}
    </div>
  `).join("");
}

// Filtros
document.addEventListener("DOMContentLoaded", () => {
  renderServicos();

  const botoes = document.querySelectorAll(".filter-btn");
  botoes.forEach(btn => {
    btn.addEventListener("click", () => {
      botoes.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderServicos(btn.dataset.filter);
    });
  });

  // Formulário de agendamento
  const form = document.getElementById("agendamento-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("nome").value;
      const servico = document.getElementById("servico").options[document.getElementById("servico").selectedIndex].text;
      const data = document.getElementById("data").value;
      const horario = document.getElementById("horario").value;

      alert(`Agendamento realizado com sucesso!\n\nNome: ${nome}\nServiço: ${servico}\nData: ${data}\nHorário: ${horario}\n\nEntraremos em contato para confirmar.`);
      form.reset();
    });
  }
});

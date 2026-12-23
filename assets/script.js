/* ============================================================
   Negrett Cabelos, interações
   ============================================================ */

// Link único de agendamento (Booksy). Trocar aqui se necessário.
const BOOKING_URL = "https://booksy.com/pt-br/211337_negrett-cabelos_saloes-de-beleza_1016889_sao-jose-do-rio-preto";

document.querySelectorAll("[data-booking]").forEach((el) => {
  el.setAttribute("href", BOOKING_URL);
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

// ============================================================
// Seções com foto: enquanto não há imagens, ficam ocultas.
// Quando as fotos estiverem prontas, troque para true e a seção
// (e o link no menu) voltam a aparecer automaticamente.
// ============================================================
const MOSTRAR_ESPACO = true;     // seção "Conheça nosso espaço" (galeria)
const MOSTRAR_FOTO_SOBRE = true; // foto do Douglas na seção "Sobre"

if (!MOSTRAR_ESPACO) {
  const espaco = document.getElementById("espaco");
  if (espaco) espaco.setAttribute("hidden", "");
  document
    .querySelectorAll('a[href="#espaco"]')
    .forEach((a) => a.setAttribute("hidden", ""));
}
if (!MOSTRAR_FOTO_SOBRE) {
  const foto = document.querySelector(".about__photo");
  if (foto) foto.setAttribute("hidden", "");
  const about = document.querySelector(".about");
  if (about) about.classList.add("about--no-photo");
}

/* ---------- Serviços ---------- */
const SERVICES = [
  {
    title: "Corte especializado em cabelos com curvatura",
    tag: "curvatura", icon: "scissors",
    desc: "Corte que respeita o movimento natural do fio, com higienização e finalização completa. Definido no atendimento, após a avaliação da curvatura e uma conversa entre especialista e cliente.",
    price: "190", priceFrom: true, duration: "1h10",
  },
  {
    title: "Corte + Tratamento Completo",
    tag: "tratamento", icon: "sparkle",
    desc: "Corte especializado em curvatura com cuidado extra: higienização, tratamento nutritivo, finalização e secagem. Ideal para sair com o cabelo cortado, tratado e finalizado de uma vez.",
    price: "280", priceFrom: true, duration: "1h30",
  },
  {
    title: "Corte + Ritual Deva Curl",
    tag: "tratamento", icon: "drop",
    desc: "Ritual em quatro etapas: higienização (low/no poo), hidratação, corte e finalização. Indicado para cabelos porosos, ressecados ou descoloridos, que pedem mais nutrição.",
    price: "300", duration: "1h40",
  },
  {
    title: "Hidratação",
    tag: "tratamento", icon: "drop",
    desc: "Tratamento de nutrição com a linha Arvensis, escolhida conforme a necessidade do cabelo. Devolve maciez, brilho e definição à curvatura.",
    price: "160", priceFrom: true, duration: "1h",
  },
  {
    title: "Corte Taperedcut",
    tag: "curvatura", icon: "scissors",
    desc: "Mais volume e comprimento no topo, com as laterais e a nuca gradualmente mais baixas. Inclui higienização e finalização.",
    price: "190", duration: "1h20",
  },
  {
    title: "Corte Black Power",
    tag: "curvatura", icon: "afro",
    desc: "Valoriza o volume e o formato do cabelo crespo em sua forma mais autêntica e cheia de atitude. Inclui finalização.",
    price: "130", duration: "1h",
  },
  {
    title: "Manutenção do Pixie",
    tag: "curvatura", icon: "scissors",
    desc: "Manutenção do corte curto (pixie) para manter o formato e o caimento sempre em dia.",
    price: "130", duration: "50min",
  },
  {
    title: "Corte + Nu dreads",
    tag: "curvatura", icon: "afro",
    desc: "Corte afro curto com finalização em nudreds, criando textura e um acabamento cheio de personalidade.",
    price: "120", duration: "45min",
  },
  {
    title: "Corte Masculino",
    tag: "masc", icon: "scissors",
    desc: "Corte masculino simples. Cabelo médio, com finalização ou risco tem valor adicional.",
    price: "85", priceFrom: true, duration: "45min",
  },
  {
    title: "Corte + Barba",
    tag: "masc", icon: "scissors",
    desc: "Corte de cabelo + barba aparada e alinhada.",
    price: null, duration: "1h",
  },
  {
    title: "Higienização e finalização",
    tag: "tratamento", icon: "drop",
    desc: "Lavagem e finalização completa, para realçar a definição e o brilho da sua curvatura.",
    price: "150", duration: "40min",
  },
];

const TAG_LABEL = { curvatura: "Curvatura", tratamento: "Tratamento", masc: "Masculino" };

const ICONS = {
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 12.5 20 20M8.1 8.1 12 12"/>',
  sparkle: '<path d="M12 3v18M3 12h18M6 6l12 12M18 6 6 18"/>',
  drop: '<path d="M12 2s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z"/>',
  afro: '<path d="M5 12a7 7 0 0 1 14 0"/><path d="M4 12h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z"/><path d="M9 18v3M12 18v3M15 18v3"/>',
};

function serviceCard(s) {
  const priceHTML = s.price
    ? `<span class="price">${s.priceFrom ? '<small>a partir de</small> ' : ''}R$ ${s.price}</span>`
    : `<span class="price" style="font-size:.95rem">Sob consulta</span>`;
  return `
    <article class="card reveal">
      <div class="card__top">
        <svg class="card__icon" viewBox="0 0 24 24" fill="none" stroke="var(--terracota-dark)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[s.icon] || ICONS.scissors}</svg>
        <span class="tag tag--${s.tag}">${TAG_LABEL[s.tag]}</span>
      </div>
      <h3>${s.title}</h3>
      <p class="card__desc">${s.desc}</p>
      <div class="card__meta">
        ${priceHTML}
        <span class="duration">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          ${s.duration}
        </span>
      </div>
      <a href="${BOOKING_URL}" target="_blank" rel="noopener" class="btn btn--ghost btn--block">Agendar este serviço</a>
    </article>`;
}

const grid = document.getElementById("servicesGrid");
if (grid) grid.innerHTML = SERVICES.map(serviceCard).join("");

/* ---------- Depoimentos (Google) ---------- */
// Avaliações reais coletadas do Google Meu Negócio do Negrett.
// Para adicionar/atualizar, basta editar a lista abaixo.
const REVIEWS = [
  { name: "Nathalia", text: "Resultado sempre incrível! Saio de lá me sentindo outra pessoa, com o cabelo lindo e definido." },
  { name: "Larice", text: "O Negrett é sempre muito atencioso, ótimo profissional! Entende exatamente o que o meu cabelo precisa." },
  { name: "Juliana", text: "Fiquei muito feliz ao encontrar de fato um lugar em Rio Preto que saiba cuidar de cabelo crespo como o meu. Recomendo!" },
  { name: "Milena", text: "Atendimento sensacional, deixou meu cabelo perfeito. Já virei cliente fiel." },
  { name: "Bianca", text: "Especialista de verdade em cacho e crespo. Finalmente encontrei um lugar que respeita a minha curvatura." },
  { name: "Fernando", text: "Excelente atendimento e corte de cabelo. Satisfação total, recomendo demais!" },
];

function initials(name) { return name.trim().charAt(0).toUpperCase(); }
function reviewCard(r) {
  return `
    <article class="review reveal">
      <div class="stars">★★★★★</div>
      <p>“${r.text}”</p>
      <div class="review__author">
        <div class="review__avatar">${initials(r.name)}</div>
        <div>
          <b>${r.name}</b>
          <span>Avaliação no Google</span>
        </div>
      </div>
    </article>`;
}
const rGrid = document.getElementById("reviewsGrid");
if (rGrid) rGrid.innerHTML = REVIEWS.map(reviewCard).join("");

/* ---------- Horário de funcionamento ---------- */
/* Ajuste os horários reais aqui. dow: 0=Domingo ... 6=Sábado */
const HOURS = [
  { dow: 1, label: "Segunda", value: "Fechado" },
  { dow: 2, label: "Terça",   value: "09h às 19h" },
  { dow: 3, label: "Quarta",  value: "09h às 19h" },
  { dow: 4, label: "Quinta",  value: "09h às 19h" },
  { dow: 5, label: "Sexta",   value: "09h às 19h" },
  { dow: 6, label: "Sábado",  value: "09h às 18h" },
  { dow: 0, label: "Domingo", value: "Fechado" },
];
const hoursList = document.getElementById("hoursList");
if (hoursList) {
  const today = new Date().getDay();
  hoursList.innerHTML = HOURS.map(
    (h) => `<li class="${h.dow === today ? "today" : ""}"><b>${h.label}${h.dow === today ? " · hoje" : ""}</b><span>${h.value}</span></li>`
  ).join("");
}

/* ---------- Ano no rodapé ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- Menu mobile ---------- */
const header = document.getElementById("header");
const toggle = document.getElementById("navToggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("nav-open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  header.querySelectorAll(".nav a, .header-cta a").forEach((a) =>
    a.addEventListener("click", () => {
      header.classList.remove("nav-open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Header sombra ao rolar ---------- */
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Sticky CTA mobile (mostra após o hero) ---------- */
const mobileCta = document.getElementById("mobileCta");
const hero = document.getElementById("inicio");
if (mobileCta && hero && "IntersectionObserver" in window) {
  const ob = new IntersectionObserver(
    ([e]) => mobileCta.classList.toggle("show", !e.isIntersecting),
    { threshold: 0, rootMargin: "-70px 0px 0px 0px" }
  );
  ob.observe(hero);
}

/* ---------- Reveal on scroll ---------- */
if ("IntersectionObserver" in window) {
  const revObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  const observeReveals = () =>
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => revObserver.observe(el));
  observeReveals();
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}

/* ---------- Lightbox da galeria (ampliar + navegar) ---------- */
(function () {
  const imgs = Array.from(document.querySelectorAll(".gallery__item img"));
  if (!imgs.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML =
    '<button class="lightbox__close" aria-label="Fechar">\u00d7</button>' +
    '<button class="lightbox__nav lightbox__prev" aria-label="Foto anterior">\u2039</button>' +
    '<img alt="" />' +
    '<button class="lightbox__nav lightbox__next" aria-label="Pr\u00f3xima foto">\u203a</button>';
  document.body.appendChild(box);
  const big = box.querySelector("img");
  let i = 0;
  const show = (n) => {
    i = (n + imgs.length) % imgs.length;
    const im = imgs[i];
    big.src = im.currentSrc || im.src;
    big.alt = im.alt || "";
  };
  const close = () => box.classList.remove("open");
  box.querySelector(".lightbox__prev").addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
  box.querySelector(".lightbox__next").addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.classList.contains("lightbox__close")) close();
  });
  document.addEventListener("keydown", (e) => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(i - 1);
    else if (e.key === "ArrowRight") show(i + 1);
  });
  imgs.forEach((im, idx) => im.addEventListener("click", () => { show(idx); box.classList.add("open"); }));
})();

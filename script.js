/* =====================================================
   PORTFÓLIO — Enzo Sonego
   Para mudar textos de projetos, contatos ou links,
   edite só os dados aqui no começo do arquivo.
   ===================================================== */

/* ---------- DADOS ---------- */

const CONFIG = {
  name: "Enzo Sonego",
  whatsapp: "5514996920447",
  email: "enzosonego106@gmail.com",
  github: "https://github.com/enzosonego10",
};

const PROJECTS = [
  {
    id: "point-pet", name: "Point Pet", category: "PROJETO WEB · MAPA COLABORATIVO", filter: "web",
    description: "Mapa colaborativo de locais para pets.", technologies: ["HTML"],
    problem: "Reunir locais voltados a pets em um mapa colaborativo.",
    demo: "https://point-pet-map.vercel.app/", repository: "https://github.com/enzosonego10/point-pet", publicRepository: true,
    image: "images/point-pet-preview.webp?v=2", imageLarge: "images/point-pet-hd.webp?v=2", focal: "0% 50%",
    features: ["Mapa colaborativo de locais para pets", "Repositório público no GitHub"],
    implementation: "O repositório público identifica o projeto como uma aplicação em HTML. Os detalhes de implementação podem ser consultados diretamente no código.",
    note: "Captura do mapa colaborativo em funcionamento.",
  },
  {
    id: "manutencao-escola-agricola", name: "Manutenção da Escola Agrícola", category: "SISTEMA WEB · PROJETO ESCOLAR", filter: "sistema",
    description: "Sistema para manutenção de instalações, espaços e equipamentos da escola.", technologies: ["PHP"],
    problem: "Permitir que alunos registrem e acompanhem pedidos enquanto a equipe administrativa organiza a execução.",
    repository: "https://github.com/enzosonego10/manutencao-da-escola-agricola", publicRepository: true,
    image: "images/manutencao-escola-preview.webp?v=2", imageLarge: "images/manutencao-escola-hd.webp?v=2", focal: "50% 0%",
    features: ["Registro e acompanhamento de pedidos", "Organização da execução pela equipe administrativa", "Repositório público no GitHub"],
    implementation: "O repositório público identifica o projeto como uma aplicação em PHP. Os detalhes de implementação podem ser consultados diretamente no código.",
    note: "Captura da visão administrativa do painel de manutenção.",
  },
  {
    id: "orgalume", name: "OrgaLume", category: "PAINEL PESSOAL · ORGANIZAÇÃO", filter: "web",
    description: "Seu dia, mais organizado: painel pessoal com tarefas, agenda, projetos e notas.", technologies: ["HTML"],
    problem: "Reunir em um só painel tarefas, agenda, projetos e notas pessoais.",
    demo: "https://orgalume.vercel.app/", repository: "https://github.com/enzosonego10/orgalume", publicRepository: true,
    image: "images/orgalume-preview.webp?v=2", imageLarge: "images/orgalume-hd.webp?v=2", focal: "50% 25%",
    features: ["Tarefas", "Agenda", "Projetos", "Notas", "Repositório público no GitHub"],
    implementation: "O repositório público identifica o projeto como uma aplicação em HTML. Os detalhes de implementação podem ser consultados diretamente no código.",
    note: "Captura do painel pessoal em funcionamento.",
  },
  {
    id: "caderno-retirante-jogo", name: "Caderno de Retirante", category: "JOGO DIDÁTICO · PROJETO PRIVADO", filter: "educativo",
    description: "Jogo didático de navegador inspirado em Vidas Secas, sobre seca, escolhas e migração forçada.", technologies: ["JavaScript"],
    problem: "Criar uma experiência didática de navegador sobre seca, escolhas e migração forçada.",
    repository: "https://github.com/enzosonego10/caderno-de-retirante", publicRepository: false,
    image: "images/caderno-retirante-preview.webp?v=2", imageLarge: "images/caderno-retirante-hd.webp?v=2", focal: "50% 0%",
    features: ["Jogo didático de navegador", "Tema inspirado em Vidas Secas", "Repositório privado"],
    implementation: "O repositório identifica o projeto como uma aplicação em JavaScript.",
    note: "Captura da introdução do jogo didático. O repositório é privado.",
  },
  {
    id: "war-news", name: "War News Web", category: "SITE EDUCATIVO · PROJETO PRIVADO", filter: "educativo",
    description: "Site educativo sobre conflitos históricos e atuais, com descrições detalhadas de guerras e soldados.", technologies: ["JavaScript"],
    problem: "Apresentar conflitos e seus protagonistas em uma experiência educativa de navegação simples.",
    repository: "https://github.com/enzosonego10/War-News-Web", publicRepository: false,
    image: "images/war-news-preview.webp?v=2", imageLarge: "images/war-news-hd.webp?v=2", focal: "50% 20%",
    features: ["Conteúdo sobre guerras e soldados", "Projeto educativo", "Repositório privado"],
    implementation: "O repositório identifica o projeto como uma aplicação em JavaScript.",
    note: "Captura local disponível. O repositório é privado.",
  },
  {
    id: "mundo-conflito", name: "O Mundo em Conflito", category: "SITE EDUCATIVO · PROJETO PRIVADO", filter: "educativo",
    description: "Trabalho escolar que apresenta conflitos modernos de forma simples e direta.", technologies: ["HTML"],
    problem: "Organizar conteúdo introdutório sobre conflitos modernos para uso escolar.",
    repository: "https://github.com/enzosonego10/O-mundo-em-conflito", publicRepository: false,
    image: "images/conflitos-preview.webp?v=2", imageLarge: "images/conflitos-hd.webp?v=2", focal: "50% 50%",
    features: ["Conteúdo educativo sobre conflitos modernos", "Projeto escolar", "Repositório privado"],
    implementation: "O repositório identifica o projeto como uma aplicação em HTML.",
    note: "Captura local disponível. O repositório é privado.",
  },
  {
    id: "techub", name: "TecHUB Biblioteca", category: "SISTEMA WEB · PROJETO PRIVADO", filter: "sistema",
    description: "Trabalho escolar para a biblioteca.", technologies: ["PHP"],
    problem: "Apoiar as atividades da biblioteca escolar em um sistema web.",
    demo: "https://techub-biblioteca.vercel.app/", repository: "https://github.com/enzosonego10/techub-biblioteca", publicRepository: false,
    image: "images/techub-preview.webp?v=2", imageLarge: "images/techub-hd.webp?v=2", focal: "50% 50%",
    features: ["Sistema web para biblioteca escolar", "Repositório privado"],
    implementation: "O repositório identifica o projeto como uma aplicação em PHP.",
    note: "Captura local disponível. O repositório é privado.",
  },
];

const VALID_FILTERS = ["all", "web", "sistema", "educativo"];

/* ---------- AJUDANTES ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const ICON = (name, cls = "icon icon-sm") => `<svg class="${cls}"><use href="#i-${name}"/></svg>`;

/** Lê e grava parâmetros na URL (?categoria=web&projeto=orgalume) sem recarregar a página. */
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}
function setParam(key, value) {
  try {
    const url = new URL(window.location.href);
    if (value === null) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    history.replaceState(null, "", url);
  } catch (e) {
    /* Em alguns navegadores, abrir o arquivo direto do computador bloqueia isso. Sem problema. */
  }
}

function whatsappUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Aceita um e-mail válido ou um telefone com pelo menos 8 dígitos. */
function isValidContact(value) {
  const v = value.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, "").length >= 8;
}

function buildContactMessage(f) {
  return `Olá, ${CONFIG.name}! Meu nome é ${f.name.trim()}.\nContato: ${f.contact.trim()}\nProjeto: ${f.type}\nDescrição: ${f.description.trim()}\nOrçamento: ${f.budget || "A conversar"}`;
}

/* ---------- ANIMAÇÃO AO ROLAR ---------- */

const scrollObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 })
  : null;

function watchAnimations(root = document) {
  $$("[data-animate]:not(.is-visible)", root).forEach((el) => {
    const delay = el.dataset.delay;
    if (delay) el.style.transitionDelay = `${delay}ms`;
    if (scrollObserver) scrollObserver.observe(el);
    else el.classList.add("is-visible");
  });
}

/* ---------- MENU MOBILE ---------- */

const menuToggle = $("#menuToggle");
const menuMobile = $("#menuMobile");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menuMobile.hidden = !open;
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
$$("a", menuMobile).forEach((a) => a.addEventListener("click", () => setMenu(false)));
menuMobile.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 768) setMenu(false); });

/* ---------- PROJETOS: LISTA E FILTROS ---------- */

const grid = $("#projectsGrid");
let currentFilter = VALID_FILTERS.includes(getParam("categoria")) ? getParam("categoria") : "all";

function projectCard(p, i) {
  const tags = p.technologies.map((t) => `<span class="tag">${t}</span>`).join("");
  const repoLink = p.repository
    ? `<a href="${p.repository}" target="_blank" rel="noopener noreferrer" class="link-small">GitHub ${ICON("arrow-up-right")}</a>`
    : "";
  return `
    <div data-animate data-delay="${(i % 3) * 80}">
      <article class="project" data-id="${p.id}">
        <button type="button" class="project-thumb" data-open="${p.id}" aria-label="Ampliar projeto ${p.name}">
          <div class="preview-frame">
            <div class="browser-bar"><span class="dots">● ● ●</span><span class="bar-name">${p.name}</span><span>↗</span></div>
            <img class="preview-image" src="${p.image}" alt="Captura da página de ${p.name}" loading="lazy" style="object-position:${p.focal}">
          </div>
        </button>
        <p class="project-category">${p.category}</p>
        <h3>${p.name}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="tags">${tags}</div>
        <div class="project-actions">
          <button type="button" class="expand-btn" data-open="${p.id}">Ampliar projeto ${ICON("maximize")}</button>
          ${repoLink}
        </div>
      </article>
    </div>`;
}

function renderProjects() {
  const visible = PROJECTS.filter((p) => currentFilter === "all" || p.filter === currentFilter);
  grid.innerHTML = visible.map(projectCard).join("");
  watchAnimations(grid);
  $$(".filter").forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.filter === currentFilter)));
}

$$(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    setParam("categoria", currentFilter === "all" ? null : currentFilter);
    renderProjects();
  });
});

grid.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open]");
  if (trigger) openProject(trigger.dataset.open);
});

/* ---------- JANELA DO PROJETO ---------- */

const projectDialog = $("#projectDialog");
const zoomDialog = $("#zoomDialog");
let openedProject = null;

function setLink(el, href) {
  if (href) { el.href = href; el.hidden = false; } else { el.hidden = true; }
}

function openProject(id, updateUrl = true) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  openedProject = p;

  $("#pd-bar-name").textContent = p.name;
  const img = $("#pd-image");
  img.src = p.image;
  img.alt = `Captura da página de ${p.name}`;
  img.style.objectPosition = p.focal;
  $("#pd-note").textContent = p.note;
  $("#pd-category").textContent = p.category;
  $("#pd-title").textContent = p.name;
  $("#pd-desc").textContent = p.description;
  $("#pd-tags").innerHTML = p.technologies.map((t) => `<span class="tag">${t}</span>`).join("");
  $("#pd-problem").textContent = p.problem;
  $("#pd-features").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
  $("#pd-impl").textContent = p.implementation;
  setLink($("#pd-demo"), p.demo);
  setLink($("#pd-repo"), p.repository);
  $("#pd-private").hidden = p.publicRepository;

  if (!projectDialog.open) projectDialog.showModal();
  projectDialog.scrollTop = 0;
  if (updateUrl) setParam("projeto", p.id);
}

projectDialog.addEventListener("close", () => {
  openedProject = null;
  setParam("projeto", null);
});

/* ---------- JANELA DE ZOOM ---------- */

let zoom = 1;
const zoomImage = $("#zoomImage");
const zoomValue = $("#zoomValue");

function applyZoom() {
  zoomImage.style.width = `${zoom * 100}%`;
  zoomValue.textContent = `${Math.round(zoom * 100)}%`;
}

$("#openZoom").addEventListener("click", () => {
  if (!openedProject) return;
  zoomImage.src = openedProject.imageLarge;
  zoomImage.alt = `Captura em alta definição de ${openedProject.name}`;
  zoomDialog.setAttribute("aria-label", `Captura em alta definição de ${openedProject.name}`);
  zoom = 1;
  applyZoom();
  zoomDialog.showModal();
});
$("#zoomOut").addEventListener("click", () => { zoom = Math.max(0.5, +(zoom - 0.25).toFixed(2)); applyZoom(); });
$("#zoomIn").addEventListener("click", () => { zoom = Math.min(4, +(zoom + 0.25).toFixed(2)); applyZoom(); });
$("#zoomReset").addEventListener("click", () => { zoom = 1; applyZoom(); });

/* ---------- FECHAR JANELAS (botão X e clique fora) ---------- */

[projectDialog, zoomDialog].forEach((dlg) => {
  $("[data-close]", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
});

/* ---------- CONTATO ---------- */

$("#whatsappBtn").href = whatsappUrl(CONFIG.whatsapp, "Olá! Conheci seu portfólio e gostaria de conversar sobre a criação de um site para minha empresa.");
$("#emailLink").href = `mailto:${CONFIG.email}`;
$("#githubLink").href = CONFIG.github;

const form = $("#contactForm");
const contactInput = $("#cf-contact");
const contactError = $("#cf-contact-error");
const typeSelect = $("#cf-type");

// Botões "Conversar sobre o projeto" já escolhem o tipo no formulário
$$("[data-type]").forEach((a) => {
  a.addEventListener("click", () => { typeSelect.value = a.dataset.type; });
});

contactInput.addEventListener("input", () => {
  contactError.hidden = true;
  contactInput.removeAttribute("aria-invalid");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const contact = String(data.get("contact") || "");
  if (!isValidContact(contact)) {
    contactError.hidden = false;
    contactInput.setAttribute("aria-invalid", "true");
    contactInput.focus();
    return;
  }
  const msg = buildContactMessage({
    name: String(data.get("name")),
    contact,
    type: String(data.get("type")),
    description: String(data.get("description")),
    budget: String(data.get("budget") || ""),
  });
  window.open(whatsappUrl(CONFIG.whatsapp, msg), "_blank", "noopener,noreferrer");
});

/* ---------- INÍCIO ---------- */

$("#year").textContent = new Date().getFullYear();
watchAnimations();
renderProjects();

// Se o link já veio com ?projeto=..., abre a janela daquele projeto
const initialProject = getParam("projeto");
if (initialProject) openProject(initialProject, false);

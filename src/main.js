import { renderHero } from "./sections/renderHero.js";
import {
  renderManifesto,
  renderMaterials,
  renderRunway,
  renderHackathons,
  renderFooter,
} from "./sections/renderSections.js";

const state = {
  theme: "acid",
  activeMaterial: "all",
  openDrawerId: "apiradar",
  peelMask: false,
};

function renderApp() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const root = document.getElementById("app");

  root.innerHTML = `
    <nav class="atelier-nav" aria-label="Primary Navigation">
      <a href="#top">Cover</a>
      <a href="#manifesto" class="nav-hide-sm">Mindset</a>
      <a href="#materials" class="nav-hide-sm">Craft</a>
      <a href="#runway">Lookbook</a>
      <a href="#hackathons" class="nav-hide-sm">Honors</a>
      <button type="button" id="theme-toggle-btn" class="theme-pill">
        ${state.theme === "acid" ? "Noir Mode" : "Acid Mode"}
      </button>
    </nav>

    <main>
      ${renderHero()}
      <div class="ticker-wrap" aria-hidden="true">
        <div class="ticker-track">
          <span>HARIPRIYA · BANGALORE · AI × SYSTEMS × EDITORIAL UI · BUILD · BREAK · LEARN · REPEAT · 13 REPOSITORIES · TECHNOVA FINALIST ·</span>
          <span>HARIPRIYA · BANGALORE · AI × SYSTEMS × EDITORIAL UI · BUILD · BREAK · LEARN · REPEAT · 13 REPOSITORIES · TECHNOVA FINALIST ·</span>
        </div>
      </div>
      ${renderManifesto()}
      ${renderMaterials(state.activeMaterial)}
      ${renderRunway(state.activeMaterial, state.openDrawerId)}
      ${renderHackathons()}
    </main>

    ${renderFooter()}
  `;

  bindEvents();
}

function bindEvents() {
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    state.theme = state.theme === "acid" ? "noir" : "acid";
    renderApp();
  });

  const peelBtn = document.getElementById("peel-mask-btn");
  peelBtn?.addEventListener("click", () => {
    state.peelMask = !state.peelMask;
    const peeled = document.getElementById("hero-peeled-layer");
    const masked = document.getElementById("hero-masked-layer");
    const disp = document.getElementById("hero-displacement");
    if (peeled && masked && disp) {
      peeled.setAttribute("opacity", state.peelMask ? "0.96" : "0");
      masked.setAttribute("opacity", state.peelMask ? "0.22" : "1");
      disp.setAttribute("scale", state.peelMask ? "4" : "18");
    }
    peelBtn.textContent = state.peelMask ? "Restore Mask" : "Peel Mask";
    peelBtn.setAttribute("aria-pressed", String(state.peelMask));
  });

  document.querySelectorAll("[data-material]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mat = btn.getAttribute("data-material");
      state.activeMaterial = state.activeMaterial === mat ? "all" : mat;
      renderApp();
    });
  });

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeMaterial = btn.getAttribute("data-filter");
      renderApp();
    });
  });

  document.querySelectorAll("[data-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-drawer");
      state.openDrawerId = state.openDrawerId === id ? null : id;
      renderApp();
    });
  });
}

renderApp();

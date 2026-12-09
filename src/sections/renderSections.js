import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";

export function renderManifesto() {
  return `
    <section id="manifesto" class="atelier-section">
      <div class="section-kicker">01 // The Mindset</div>
      <div class="manifesto-grid">
        <div>
          <h2 class="section-heading">
            Code is my fabric.<br />
            First principles are the cut.
          </h2>
          <p class="manifesto-lead">${profile.headline}</p>
          <p class="manifesto-copy">${profile.subheadline}</p>
          <p class="manifesto-copy">
            Whether it's simulating U-shaped AMAT curves in Three.js, building zero-cloud audio DSP
            pipelines, or orchestrating six AI agents to tear apart a business spec, I build to
            understand every seam—and to make software people genuinely enjoy touching.
          </p>
        </div>

        <aside class="manifesto-card" aria-label="Atelier Dossier">
          <h3>Atelier Dossier // ${profile.handle}</h3>
          <ul class="manifesto-facts">
            <li><strong>Designer / Engineer</strong><span>${profile.fullName}</span></li>
            <li><strong>Studio Base</strong><span>${profile.location}</span></li>
            <li><strong>Discipline</strong><span>${profile.role}</span></li>
            <li><strong>Status</strong><span>${profile.availability}</span></li>
            <li><strong>Mantra</strong><span>${profile.mantra}</span></li>
          </ul>
        </aside>
      </div>
    </section>
  `;
}

export function renderMaterials(activeMaterial) {
  return `
    <section id="materials" class="atelier-section">
      <div class="section-kicker">02 // Fabrics &amp; Craft</div>
      <h2 class="section-heading">How I Build Everything</h2>
      <p class="manifesto-copy" style="max-width: 64ch;">
        Click any material below to filter the Lookbook by the engineering craft behind it.
      </p>
      <div class="materials-grid">
        ${profile.materials
          .map(
            (mat) => `
          <button
            type="button"
            class="material-card ${activeMaterial === mat.id ? "is-active" : ""}"
            data-material="${mat.id}"
          >
            <span class="material-label">${mat.label}</span>
            <h3>${mat.subtitle}</h3>
            <p>${mat.description}</p>
            <div class="tag-row">
              ${mat.tags.map((tag) => `<span class="tag-chip">${tag}</span>`).join("")}
            </div>
          </button>
        `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderRunway(activeMaterial, openDrawerId) {
  const filters = [
    { id: "all", label: "All Looks (06)" },
    { id: "raw-silk", label: "Neural Thread" },
    { id: "structural-steel", label: "Structural Steel" },
    { id: "the-loom", label: "The Atelier Loom" },
  ];

  const visible =
    activeMaterial === "all"
      ? projects
      : projects.filter((p) => p.material === activeMaterial);

  return `
    <section id="runway" class="atelier-section">
      <div class="runway-header">
        <div>
          <div class="section-kicker">03 // The Lookbook</div>
          <h2 class="section-heading" style="margin-bottom: 0;">Selected Drops</h2>
        </div>
        <div class="filter-pills" role="group" aria-label="Filter projects by craft">
          ${filters
            .map(
              (f) => `
            <button
              type="button"
              class="filter-pill ${activeMaterial === f.id ? "is-active" : ""}"
              data-filter="${f.id}"
            >
              ${f.label}
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="lookbook-list">
        ${visible
          .map((project) => {
            const isOpen = openDrawerId === project.id;
            return `
            <article class="look-card">
              <div class="look-top">
                <span class="look-meta">${project.lookNumber} // ${project.season}</span>
                <div class="tag-row">
                  ${project.stack.map((tech) => `<span class="tag-chip">${tech}</span>`).join("")}
                </div>
              </div>

              <h3 class="look-title">${project.title}</h3>
              <p class="look-tagline">${project.tagline}</p>

              <div class="look-inspiration">
                <strong>The Spark: </strong>${project.inspiration}
              </div>

              <div class="look-actions">
                <button
                  type="button"
                  class="look-btn"
                  data-drawer="${project.id}"
                  aria-expanded="${isOpen}"
                >
                  ${isOpen ? "Hide Pattern Notes" : `Learn: ${project.conceptLearned}`}
                </button>

                <div class="look-links">
                  <a href="${project.repoUrl}" target="_blank" rel="noreferrer" class="look-btn">
                    GitHub ↗
                  </a>
                  ${
                    project.liveUrl
                      ? `<a href="${project.liveUrl}" target="_blank" rel="noreferrer" class="look-btn look-btn--primary">Live Experience ↗</a>`
                      : ""
                  }
                </div>
              </div>

              ${
                isOpen
                  ? `<div class="look-drawer">
                      <h4>Pattern Anatomy // ${project.conceptLearned}</h4>
                      <p>${project.howItWorks}</p>
                    </div>`
                  : ""
              }
            </article>
          `;
          })
          .join("")}
      </div>
    </section>
  `;
}

export function renderHackathons() {
  return `
    <section id="hackathons" class="atelier-section">
      <div class="section-kicker">04 // Runway Honors</div>
      <h2 class="section-heading">Built Under Pressure</h2>
      <div class="hackathon-grid">
        ${profile.hackathons
          .map(
            (item) => `
          <article class="hackathon-card">
            <div>
              <span class="hackathon-badge">${item.badge}</span>
              <h3 class="look-title" style="font-size: 1.8rem; margin-top: 0.85rem;">${item.project}</h3>
              <p style="font-family: var(--font-mono); font-size: 0.76rem; opacity: 0.78; margin: 0 0 0.75rem;">
                ${item.event}
              </p>
              <p style="margin: 0; line-height: 1.55; font-size: 0.96rem;">${item.role}</p>
            </div>
            <div class="look-links">
              <a href="${item.repoUrl}" target="_blank" rel="noreferrer" class="look-btn">Source ↗</a>
              ${
                item.liveUrl
                  ? `<a href="${item.liveUrl}" target="_blank" rel="noreferrer" class="look-btn look-btn--primary">Live Demo ↗</a>`
                  : ""
              }
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    </section>
  `;
}

export function renderFooter() {
  return `
    <footer class="atelier-footer">
      <div class="footer-inner">
        <div>
          <p style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 0.75rem;">
            ${profile.availability} · ${profile.location}
          </p>
          <h2 class="footer-title">LET'S BUILD<br />WHAT'S NEXT.</h2>
        </div>
        <div class="look-links">
          <a href="${profile.links.github}" target="_blank" rel="noreferrer" class="look-btn look-btn--primary">
            GitHub (@${profile.handle}) ↗
          </a>
          <a href="${profile.links.linkedin}" target="_blank" rel="noreferrer" class="look-btn">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </footer>
  `;
}

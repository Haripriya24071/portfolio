export function renderHero() {
  return `
    <section id="top" class="hero-poster" aria-label="Haripriya Editorial Cover">
      <div class="hero-corner hero-corner--tl">
        <div>FUTURE IS</div>
        <div>A MINDSET.</div>
      </div>

      <div class="hero-corner hero-corner--tr">
        <div>VOL. 01</div>
        <div>BANGALORE · 2026</div>
      </div>

      <div class="hero-stage">
        <svg
          class="hero-svg"
          viewBox="0 0 1200 780"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="HARIPRIYA portrait masked inside editorial display typography"
        >
          <defs>
            <filter id="liquid-warp" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.011 0.032"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                id="hero-displacement"
                in="SourceGraphic"
                in2="noise"
                scale="18"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>

            <mask id="haripriya-letter-mask">
              <rect width="1200" height="780" fill="black" />
              <g filter="url(#liquid-warp)">
                <text
                  x="600"
                  y="385"
                  text-anchor="middle"
                  dominant-baseline="central"
                  fill="white"
                  font-family="Anton, Impact, sans-serif"
                  font-size="240"
                  textLength="1140"
                  lengthAdjust="spacingAndGlyphs"
                  transform="translate(600, 390) scale(1, 2.72) translate(-600, -390)"
                >
                  HARIPRIYA
                </text>
              </g>
            </mask>
          </defs>

          <g id="hero-peeled-layer" opacity="0" style="transition: opacity 0.35s ease;">
            <g transform="translate(600, 390) rotate(-90) scale(1.32) translate(-600, -390)">
              <image
                href="/assets/haripriya-raw.webp"
                x="150"
                y="40"
                width="900"
                height="700"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </g>

          <g id="hero-masked-layer" mask="url(#haripriya-letter-mask)" opacity="1" style="transition: opacity 0.35s ease;">
            <rect width="1200" height="780" fill="#ffffff" />
            <g transform="translate(600, 390) rotate(-90) scale(1.36) translate(-600, -390)">
              <image
                href="/assets/haripriya-raw.webp"
                x="150"
                y="40"
                width="900"
                height="700"
                preserveAspectRatio="xMidYMid slice"
              />
            </g>
          </g>
        </svg>
      </div>

      <div class="hero-corner hero-corner--bl">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          stroke-width="1.4"
          aria-hidden="true"
        >
          <circle cx="16" cy="16" r="13" />
          <ellipse cx="16" cy="16" rx="6.5" ry="13" />
          <line x1="3" y1="16" x2="29" y2="16" />
          <path d="M5.5 9.5C9.5 11.2 22.5 11.2 26.5 9.5" />
          <path d="M5.5 22.5C9.5 20.8 22.5 20.8 26.5 22.5" />
        </svg>
        <div>
          <div>ENGINEERING</div>
          <div>FUTURE</div>
          <div>FORWARD</div>
        </div>
      </div>

      <div class="hero-actions">
        <button type="button" id="peel-mask-btn" class="hero-btn hero-btn--ghost" aria-pressed="false">
          Peel Mask
        </button>
        <a href="#manifesto" class="hero-btn">Enter Atelier ↓</a>
      </div>

      <div class="hero-corner hero-corner--br">
        <div class="hero-year">2030 →</div>
        <div>Reimagining how AI products feel &amp; think.</div>
      </div>
    </section>
  `;
}

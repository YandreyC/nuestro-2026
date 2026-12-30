/* =========================================================
   MOTOR PRINCIPAL DE HISTORIAS · Nuestro 2026 Wrapped
   ========================================================= */

(() => {
  const FALLBACK_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>`;

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function photoHTML(src, alt, filenameHint) {
    return `
      <img src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="eager">
      <div class="photo-fallback" hidden>
        ${FALLBACK_SVG}
        <span>${escapeHTML(filenameHint)}</span>
      </div>`;
  }

  // Paletas moradas variadas por historia (vibras Spotify Wrapped)
  const SLIDE_SPECS = [
    {
      id: "portada",
      label: "Portada",
      theme: ["#14072c", "#3e137d", "#9333ea", "#ec4899", "#6366f1"],
      render: () => `
        <div class="slide-inner">
          <p class="eyebrow reveal" style="--d:0.04s">NUESTRO ${WRAPPED_CONFIG.year}</p>
          <div class="cover-ring reveal" style="--d:0.1s">
            <div class="cover-photo-wrap js-photo-wrap">
              ${photoHTML(WRAPPED_CONFIG.photos.portada, "Nosotros dos", "portada.jpg")}
            </div>
          </div>
          <h1 class="headline headline-xl reveal" style="--d:0.18s">
            Para ti, <span class="gradient-text headline-italic">${escapeHTML(WRAPPED_CONFIG.partnerName)}</span>
            <span class="heart-inline" aria-hidden="true">💖</span>
          </h1>
          <p class="cover-meta reveal" style="--d:0.26s">
            De parte de ${escapeHTML(WRAPPED_CONFIG.yourName)} · Nuestro resumen del año
          </p>
          <button class="btn btn-primary reveal" style="--d:0.34s" type="button" id="startBtn">
            Toca para empezar <span aria-hidden="true">→</span>
          </button>
          <p class="start-hint reveal" style="--d:0.42s">♫ Sonará «${escapeHTML(WRAPPED_CONFIG.song.title)}» de fondo</p>
        </div>`
    },
    {
      id: "contador",
      label: "Tiempo juntos",
      theme: ["#120933", "#4c1d95", "#8b5cf6", "#c026d3", "#4338ca"],
      render: () => `
        <div class="slide-inner">
          <p class="eyebrow reveal" style="--d:0.04s">NUESTRO RELOJ</p>
          <h2 class="headline headline-lg headline-italic reveal" style="--d:0.1s">Llevamos juntos…</h2>
          <div class="counter-grid reveal" style="--d:0.18s">
            <div class="counter-tile"><span class="counter-value" data-live-years>0</span><span class="counter-label">Años</span></div>
            <div class="counter-tile"><span class="counter-value" data-live-months>0</span><span class="counter-label">Meses</span></div>
            <div class="counter-tile"><span class="counter-value" data-live-days>0</span><span class="counter-label">Días</span></div>
            <div class="counter-tile"><span class="counter-value" data-live-hours>00</span><span class="counter-label">Horas</span></div>
            <div class="counter-tile"><span class="counter-value" data-live-minutes>00</span><span class="counter-label">Minutos</span></div>
            <div class="counter-tile"><span class="counter-value" data-live-seconds>00</span><span class="counter-label">Segundos</span></div>
          </div>
          <p class="since-text reveal" style="--d:0.26s">${escapeHTML(WRAPPED_CONFIG.startDateLabel)}</p>
          <button class="btn btn-glass reveal" style="--d:0.32s" type="button" id="saveCounterStoryBtn">
            📸 Guardar para Stories
          </button>
        </div>`
    },
    {
      id: "numeros",
      label: "En números",
      theme: ["#1b0736", "#5b21b6", "#a855f7", "#f472b6", "#4f46e5"],
      render: () => `
        <div class="slide-inner">
          <p class="eyebrow reveal" style="--d:0.04s">NUESTRO ${WRAPPED_CONFIG.year}</p>
          <h2 class="headline headline-lg reveal" style="--d:0.1s">Nuestro año en <span class="gradient-text headline-italic">números</span></h2>
          <div class="stats-stack">
            <div class="stat-card accent reveal" style="--d:0.18s">
              <div class="stat-card-left">
                <span class="stat-number" data-count-live-days data-live-total-days>161</span>
                <span class="stat-label" data-live-total-days-label>días juntos este año</span>
              </div>
              <span class="stat-tag" aria-hidden="true">💜</span>
            </div>
            <div class="stat-card reveal" style="--d:0.26s">
              <div class="stat-card-left">
                <span class="stat-number" data-count-target="${WRAPPED_CONFIG.stats.photosCount}">${WRAPPED_CONFIG.stats.photosCount}</span>
                <span class="stat-label">${escapeHTML(WRAPPED_CONFIG.stats.photosLabel)}</span>
              </div>
              <span class="stat-tag" aria-hidden="true">📸</span>
            </div>
            <div class="stat-card reveal" style="--d:0.34s">
              <div class="stat-card-left">
                <span class="stat-number" data-count-target="${WRAPPED_CONFIG.stats.kissesCount}">${WRAPPED_CONFIG.stats.kissesCount}</span>
                <span class="stat-label">${escapeHTML(WRAPPED_CONFIG.stats.kissesLabel)}</span>
              </div>
              <span class="stat-tag" aria-hidden="true">✨</span>
            </div>
          </div>
        </div>`
    },
    {
      id: "cancion",
      label: "Nuestra canción",
      theme: ["#1a0630", "#6b21a8", "#d946ef", "#8b5cf6", "#ec4899"],
      render: () => `
        <div class="slide-inner">
          <p class="eyebrow reveal" style="--d:0.04s">NUESTRA CANCIÓN</p>
          <div class="song-stage reveal" style="--d:0.12s">
            <div class="vinyl-disc" id="vinylDisc" aria-hidden="true"></div>
            <div class="song-cover">
              <div class="song-cover-inner js-photo-wrap">
                ${photoHTML(WRAPPED_CONFIG.song.coverImage, WRAPPED_CONFIG.song.title, "cancion.jpg")}
              </div>
            </div>
          </div>
          <h2 class="song-title reveal" style="--d:0.18s">${escapeHTML(WRAPPED_CONFIG.song.title)}</h2>
          <p class="song-artists reveal" style="--d:0.22s">${escapeHTML(WRAPPED_CONFIG.song.artists)}</p>
          <div class="song-visualizer reveal" id="songVisualizer" style="--d:0.26s" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
          <p class="song-quote reveal" style="--d:0.3s">“${escapeHTML(WRAPPED_CONFIG.song.quote)}”</p>
          <div class="song-actions reveal" style="--d:0.36s">
            <button class="btn btn-primary" type="button" id="songPlayBtn" style="width:100%">
              ♫ Reproducir / Pausar
            </button>
            ${WRAPPED_CONFIG.song.youtubeEnabled !== false ? `
            <a class="btn btn-glass" href="${escapeHTML(WRAPPED_CONFIG.song.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
              Escuchar completa en YouTube ↗
            </a>` : ""}
          </div>
        </div>`
    },
    // Línea de tiempo exacta de 5 meses
    ...WRAPPED_CONFIG.memories.map((m, idx) => ({
      id: m.id,
      label: `${m.month.charAt(0) + m.month.slice(1).toLowerCase()}`,
      theme: m.theme,
      render: () => `
        <div class="slide-inner memory-layout">
          <span class="month-pill reveal" style="--d:0.04s">${escapeHTML(m.month)}</span>
          <div class="photo-card reveal" style="--d:0.1s">
            <div class="photo-box js-photo-wrap">
              ${photoHTML(m.image, m.title, `${m.id}.jpg`)}
            </div>
          </div>
          <h2 class="headline headline-lg reveal" style="--d:0.18s">${escapeHTML(m.title)}</h2>
          <p class="memory-caption reveal" style="--d:0.24s">${escapeHTML(m.caption)}</p>
          <div class="timeline-dots reveal" style="--d:0.3s" aria-hidden="true">
            ${WRAPPED_CONFIG.memories.map((_, j) => `<span class="${j === idx ? "is-current" : ""}"></span>`).join("")}
          </div>
        </div>`
    })),
    {
      id: "premios",
      label: "Premios del año",
      theme: ["#1b0736", "#4c1d95", "#c026d3", "#8b5cf6", "#6366f1"],
      render: () => `
        <div class="slide-inner awards-layout">
          <p class="eyebrow reveal" style="--d:0.04s">RECONOCIMIENTOS OFICIALES</p>
          <h2 class="headline headline-lg reveal" style="--d:0.1s">${escapeHTML(WRAPPED_CONFIG.awards.title)}</h2>
          <div class="awards-list">
            ${WRAPPED_CONFIG.awards.items.map((award, idx) => `
              <article class="award-card reveal" style="--d:${0.18 + idx * 0.1}s">
                <span class="award-category">${escapeHTML(award.category)}</span>
                <strong class="award-winner">${escapeHTML(award.winner)}</strong>
              </article>`).join("")}
          </div>
          <p class="awards-footer reveal" style="--d:0.52s">Premios elegidos con mucho amor 💜</p>
        </div>`
    },
    {
      id: "tarjetas",
      label: "Complicidad",
      theme: ["#14062b", "#581c87", "#9333ea", "#ec4899", "#6d28d9"],
      render: () => `
        <div class="slide-inner">
          <p class="eyebrow reveal" style="--d:0.04s">NUESTRA COMPLICIDAD</p>
          <h2 class="headline headline-lg reveal" style="--d:0.08s">Toca y <span class="gradient-text headline-italic">descubre</span></h2>
          <div class="flip-stack reveal" style="--d:0.16s">
            ${WRAPPED_CONFIG.flipCards.map((c, idx) => `
              <button class="flip-card" type="button" data-flip-index="${idx}" aria-pressed="false">
                <span class="flip-card-inner">
                  <span class="flip-face flip-front">
                    <span class="flip-front-text">${escapeHTML(c.front)}</span>
                    <span class="flip-tap-badge">↻ Tocar para girar</span>
                  </span>
                  <span class="flip-face flip-back">
                    <span class="flip-back-text">${escapeHTML(c.back)}</span>
                  </span>
                </span>
              </button>`).join("")}
          </div>
          <p class="flip-hint reveal" style="--d:0.24s">Toca cada tarjeta para girarla</p>
          <button class="btn btn-glass reveal" style="--d:0.3s" type="button" data-go-next>
            Seguir <span aria-hidden="true">→</span>
          </button>
        </div>`
    },
    {
      id: "enamoran",
      label: "Lo que amo",
      theme: ["#1b0736", "#4c1d95", "#c026d3", "#8b5cf6", "#6366f1"],
      render: () => `
        <div class="slide-inner list-layout">
          <p class="eyebrow reveal" style="--d:0.04s">${escapeHTML(WRAPPED_CONFIG.reasonsILoveYou.eyebrow)}</p>
          <h2 class="headline headline-lg reveal" style="--d:0.1s">${escapeHTML(WRAPPED_CONFIG.reasonsILoveYou.title)}</h2>
          <ol class="wrapped-list">
            ${WRAPPED_CONFIG.reasonsILoveYou.items.map((item, idx) => `
              <li class="reveal" style="--d:${0.16 + idx * 0.08}s">
                <span class="list-num">${idx + 1}</span>
                <span class="list-copy">${escapeHTML(item)}</span>
              </li>`).join("")}
          </ol>
        </div>`
    },
    {
      id: "planes",
      label: "Planes 2027",
      theme: ["#120930", "#3730a3", "#9333ea", "#d946ef", "#a78bfa"],
      render: () => `
        <div class="slide-inner list-layout">
          <p class="eyebrow reveal" style="--d:0.04s">${escapeHTML(WRAPPED_CONFIG.nextYearPlans.eyebrow)}</p>
          <h2 class="headline headline-lg reveal" style="--d:0.1s">${escapeHTML(WRAPPED_CONFIG.nextYearPlans.title)}</h2>
          <ol class="wrapped-list">
            ${WRAPPED_CONFIG.nextYearPlans.items.map((item, idx) => `
              <li class="reveal" style="--d:${0.18 + idx * 0.1}s">
                <span class="list-num">${idx + 1}</span>
                <span class="list-copy">${escapeHTML(item)}</span>
              </li>`).join("")}
          </ol>
        </div>`
    },
    {
      id: "carta",
      label: "Mi carta",
      scrollable: true,
      theme: ["#14072b", "#4c1d95", "#a855f7", "#ec4899", "#5b21b6"],
      render: () => `
        <div class="letter-shell">
          <p class="eyebrow reveal" style="--d:0.04s">PARA TI</p>
          <div class="letter-photo-wrap js-photo-wrap reveal" style="--d:0.1s">
            ${photoHTML(WRAPPED_CONFIG.photos.carta, "Foto especial", "carta.jpg")}
          </div>
          <article class="letter-card reveal" style="--d:0.18s">
            <p class="letter-salutation">${escapeHTML(WRAPPED_CONFIG.letter.salutation)}</p>
            ${WRAPPED_CONFIG.letter.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}
            <p class="letter-signature">${escapeHTML(WRAPPED_CONFIG.letter.signature)}</p>
          </article>
          <button class="btn btn-primary reveal" style="--d:0.26s; width:100%;" type="button" data-go-next>
            Ver resumen de nuestro 2026 <span aria-hidden="true">→</span>
          </button>
        </div>`
    },
    {
      id: "resumen",
      label: "Resumen final",
      scrollable: true,
      theme: ["#14062b", "#581c87", "#c026d3", "#ec4899", "#6366f1"],
      render: () => `
        <div class="slide-inner" style="gap:14px">
          <div class="summary-poster reveal" style="--d:0.06s">
            <div class="summary-avatar">
              <div class="cover-photo-wrap js-photo-wrap">
                ${photoHTML(WRAPPED_CONFIG.photos.portada, "Nosotros dos", "portada.jpg")}
              </div>
            </div>
            <p class="eyebrow">NUESTRO ${WRAPPED_CONFIG.year} · RESUMEN</p>
            <h2 class="summary-title">Para ti, ${escapeHTML(WRAPPED_CONFIG.partnerName)} 💖</h2>
            <p class="summary-sub">Por ${escapeHTML(WRAPPED_CONFIG.yourName)} · Lo más importante de nuestro año</p>

            <div class="summary-time-pill">
              <span data-live-summary-line>0 años · 0 meses · 0 días</span>
              <small>${escapeHTML(WRAPPED_CONFIG.startDateLabel)}</small>
            </div>

            <div class="summary-kpis">
              <div class="summary-kpi">
                <strong data-live-total-days>161</strong>
                <span>días juntos</span>
              </div>
              <div class="summary-kpi">
                <strong>${WRAPPED_CONFIG.stats.photosCount}</strong>
                <span>fotos juntos</span>
              </div>
              <div class="summary-kpi">
                <strong>${WRAPPED_CONFIG.stats.kissesCount}</strong>
                <span>besos aprox.</span>
              </div>
            </div>

            ${WRAPPED_CONFIG.song.youtubeEnabled !== false ? `
            <a class="summary-song-chip" href="${escapeHTML(WRAPPED_CONFIG.song.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
              <span>♫</span>
              <span>${escapeHTML(WRAPPED_CONFIG.song.title)} · ${escapeHTML(WRAPPED_CONFIG.song.artists)}</span>
              <span>↗</span>
            </a>` : `
            <div class="summary-song-chip">
              <span>♫</span>
              <span>${escapeHTML(WRAPPED_CONFIG.song.title)} · ${escapeHTML(WRAPPED_CONFIG.song.artists)}</span>
              <span aria-hidden="true">♪</span>
            </div>`}

            <p class="summary-section-label">Nuestros 5 meses</p>
            <div class="summary-months-grid">
              ${WRAPPED_CONFIG.memories.map((m, idx) => `
                <button class="mini-month-btn" type="button" data-jump-slide="${4 + idx}" title="Ir a ${escapeHTML(m.month)}">
                  <span class="mini-month-img js-photo-wrap">
                    ${photoHTML(m.image, m.title, `${m.id}.jpg`)}
                  </span>
                  <span class="mini-month-label">${escapeHTML(m.shortMonth)}</span>
                </button>`).join("")}
            </div>

            <div class="summary-highlight-box">
              <div class="highlight-row">
                <strong>Nuestra frase</strong>
                <span>${escapeHTML(WRAPPED_CONFIG.flipCards[0].back)}</span>
              </div>
              <div class="highlight-row">
                <strong>Lo que más amo</strong>
                <span>Tu sonrisa · Tu forma de mirarme · Ser yo mismo contigo</span>
              </div>
              <div class="highlight-row">
                <strong>Planes 2027</strong>
                <span>Día sin relojes · Escapada sin celulares · Álbum impreso</span>
              </div>
            </div>

            <p class="summary-quote">${escapeHTML(WRAPPED_CONFIG.letter.highlightQuote)}</p>

            <div class="summary-actions">
              <button class="btn btn-primary" type="button" id="saveSummaryStoryBtn" style="width:100%">
                📸 Descargar resumen para Stories
              </button>
              <div class="summary-actions-row">
                <button class="btn btn-glass" type="button" id="restartBtn">↻ Volver a ver</button>
                ${WRAPPED_CONFIG.song.youtubeEnabled !== false ? `
                <a class="btn btn-glass" href="${escapeHTML(WRAPPED_CONFIG.song.youtubeUrl)}" target="_blank" rel="noopener noreferrer">♫ Canción ↗</a>
                ` : `<span class="btn btn-glass" aria-hidden="true">♫ MP3 activo</span>`}
              </div>
              ${WRAPPED_CONFIG.extraLink && WRAPPED_CONFIG.extraLink.url ? `
                <a class="btn-link-subtle" style="justify-content:center" href="${escapeHTML(WRAPPED_CONFIG.extraLink.url)}" target="_blank" rel="noopener noreferrer">
                  ${escapeHTML(WRAPPED_CONFIG.extraLink.label)}
                </a>` : ""}
            </div>

            <p class="summary-footer">Hecho con amor por ${escapeHTML(WRAPPED_CONFIG.yourName)} · Nuestro ${WRAPPED_CONFIG.year}</p>
          </div>
        </div>`
    }
  ];

  // Referencias del DOM
  const frame = document.getElementById("storyFrame");
  const viewport = document.getElementById("slidesViewport");
  const progressTrack = document.getElementById("progressTrack");
  const gridModal = document.getElementById("gridModal");
  const gridList = document.getElementById("gridList");
  const toastEl = document.getElementById("toast");
  const holdIndicator = document.getElementById("holdIndicator");
  const autoPlayToggle = document.getElementById("autoPlayToggle");
  const audioPill = document.getElementById("audioPill");
  const audioPillLabel = document.getElementById("audioPillLabel");
  const desktopPrev = document.getElementById("desktopPrev");
  const desktopNext = document.getElementById("desktopNext");
  const confettiCanvas = document.getElementById("confettiCanvas");

  // Estado
  let currentIndex = 0;
  let autoPlayEnabled = true;
  let isHolding = false;
  let isModalOpen = false;
  let elapsedProgress = 0;
  let lastTickTime = 0;
  let displayedProgressPercent = null;
  let rafId = null;
  let toastTimer = null;
  let summaryConfettiShown = false;
  let confettiTimeout = null;
  let isReadingScroll = false;

  // Render inicial de HUD, slides y cuadrícula
  document.getElementById("hudBrandLabel").textContent = WRAPPED_CONFIG.hudTitle;
  audioPill.title = WRAPPED_CONFIG.song.title;

  const slideEls = SLIDE_SPECS.map((spec, idx) => {
    const el = document.createElement("section");
    el.className = `slide${spec.scrollable ? " is-scrollable" : ""}`;
    el.id = `slide-${idx}`;
    el.dataset.slideId = spec.id;
    el.dataset.index = String(idx);
    el.setAttribute("aria-label", `${idx + 1}. ${spec.label}`);
    el.setAttribute("role", "tabpanel");
    el.setAttribute("aria-hidden", "true");
    el.inert = true;
    el.innerHTML = spec.render();
    el.addEventListener("scroll", () => {
      if (idx === currentIndex) {
        isReadingScroll = spec.scrollable && el.scrollTop > 2;
      }
    }, { passive: true });
    viewport.appendChild(el);
    return el;
  });

  const progressSegs = SLIDE_SPECS.map((spec, idx) => {
    const btn = document.createElement("button");
    btn.className = "progress-seg";
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    btn.setAttribute("aria-controls", `slide-${idx}`);
    btn.setAttribute("aria-label", `Ir a ${spec.label}`);
    btn.innerHTML = `<span class="progress-seg-fill"></span>`;
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      goTo(idx);
    });
    progressTrack.appendChild(btn);
    return btn;
  });

  SLIDE_SPECS.forEach((spec, idx) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "grid-tile";
    tile.innerHTML = `
      <span class="grid-tile-num">${String(idx + 1).padStart(2, "0")}</span>
      <span class="grid-tile-title">${escapeHTML(spec.label)}</span>`;
    tile.addEventListener("click", () => {
      toggleGrid(false);
      goTo(idx);
    });
    gridList.appendChild(tile);
  });

  // Manejo elegante de imágenes que aún no hayan sido colocadas
  function bindPhotoFallbacks() {
    document.querySelectorAll(".js-photo-wrap").forEach((wrap) => {
      const img = wrap.querySelector("img");
      const fallback = wrap.querySelector(".photo-fallback");
      if (!img || !fallback) return;

      const showFallback = () => {
        wrap.classList.add("is-missing");
        fallback.hidden = false;
      };
      const showImage = () => {
        wrap.classList.remove("is-missing");
        fallback.hidden = true;
      };

      img.addEventListener("error", showFallback);
      img.addEventListener("load", showImage);
      if (img.complete) {
        if (img.naturalWidth > 0) showImage();
        else showFallback();
      }
    });
  }

  // Generar estrellitas sutiles en el fondo
  function initSparkles() {
    const host = document.getElementById("sparkles");
    if (!host) return;
    for (let i = 0; i < 24; i++) {
      const dot = document.createElement("span");
      dot.className = "sparkle-dot";
      const size = (Math.random() * 3.2 + 1.5).toFixed(1);
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      dot.style.top = `${(Math.random() * 100).toFixed(1)}%`;
      dot.style.setProperty("--dur", `${(Math.random() * 3.2 + 2.6).toFixed(2)}s`);
      dot.style.setProperty("--delay", `${(Math.random() * 3).toFixed(2)}s`);
      host.appendChild(dot);
    }
  }

  // Confeti morado/rosa reutilizable
  let particles = [];
  let confettiRaf = null;

  function burstConfetti(count = 46, originX = 0.5, originY = 0.35) {
    const rect = frame.getBoundingClientRect();
    confettiCanvas.width = rect.width;
    confettiCanvas.height = rect.height;
    const colors = ["#c084fc", "#a855f7", "#e879f9", "#f472b6", "#f5d0fe", "#ffffff"];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5.2 + 2.1;
      particles.push({
        x: rect.width * originX,
        y: rect.height * originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        w: Math.random() * 7 + 4,
        h: Math.random() * 4 + 3,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      });
    }
    if (!confettiRaf) runConfetti();
  }

  function runConfetti() {
    const ctx = confettiCanvas.getContext("2d");
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.rot += p.vrot;
      p.life -= 0.013;

      ctx.save();
      ctx.globalAlpha = Math.max(p.life, 0);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }

    if (particles.length > 0) {
      confettiRaf = requestAnimationFrame(runConfetti);
    } else {
      confettiRaf = null;
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  function showToast(msg, duration = 2900) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, duration);
  }

  function applyTheme(theme) {
    const root = document.documentElement.style;
    root.setProperty("--slide-bg-1", theme[0]);
    root.setProperty("--slide-bg-2", theme[1]);
    root.setProperty("--slide-accent-1", theme[2]);
    root.setProperty("--slide-accent-2", theme[3]);
    root.setProperty("--slide-accent-3", theme[4]);
  }

  function updateGridActive() {
    gridList.querySelectorAll(".grid-tile").forEach((t, i) => {
      t.classList.toggle("is-current", i === currentIndex);
    });
    progressSegs.forEach((seg, i) => {
      const isCurrent = i === currentIndex;
      seg.setAttribute("aria-selected", String(isCurrent));
      seg.tabIndex = isCurrent ? 0 : -1;
    });
    slideEls.forEach((slide, i) => {
      slide.setAttribute("aria-hidden", String(i !== currentIndex));
      slide.inert = i !== currentIndex;
    });
  }

  function runSlideEntryEffects(spec, slideEl) {
    if (spec.id === "numeros") {
      const e = RelationshipCounter.getElapsed();
      const liveEl = slideEl.querySelector("[data-count-live-days]");
      if (liveEl) RelationshipCounter.animateCountUp(liveEl, e.totalDays, 1050);
      slideEl.querySelectorAll("[data-count-target]").forEach((el) => {
        RelationshipCounter.animateCountUp(el, Number(el.dataset.countTarget), 1200);
      });
    }
    if (spec.id === "resumen" && !summaryConfettiShown) {
      summaryConfettiShown = true;
      if (confettiTimeout) clearTimeout(confettiTimeout);
      confettiTimeout = setTimeout(() => burstConfetti(60, 0.5, 0.25), 240);
    }
  }

  function updateProgressVisuals(ratio = 0, reset = false) {
    const duration = WRAPPED_CONFIG.slideDurations[SLIDE_SPECS[currentIndex].id];
    const percent = duration === null ? 100 : Math.min(Math.floor(ratio * 100), 100);

    if (reset) {
      progressSegs.forEach((seg, idx) => {
        const fill = seg.querySelector(".progress-seg-fill");
        seg.classList.toggle("done", idx < currentIndex);
        fill.style.width = idx < currentIndex ? "100%" : (idx > currentIndex ? "0%" : `${percent}%`);
      });
      displayedProgressPercent = percent;
      return;
    }

    if (percent === displayedProgressPercent) return;
    displayedProgressPercent = percent;
    progressSegs[currentIndex].querySelector(".progress-seg-fill").style.width = `${percent}%`;
  }

  function goTo(index) {
    const clamped = Math.max(0, Math.min(SLIDE_SPECS.length - 1, index));
    const prevIdx = currentIndex;
    const isForward = clamped >= prevIdx;

    if (prevIdx !== clamped) {
      const prevEl = slideEls[prevIdx];
      prevEl.classList.remove("is-active");
      prevEl.classList.add(isForward ? "is-exiting-left" : "is-exiting-right");
      setTimeout(() => {
        prevEl.classList.remove("is-exiting-left", "is-exiting-right");
      }, 480);
    }

    currentIndex = clamped;
    elapsedProgress = 0;
    lastTickTime = performance.now();
    isReadingScroll = false;

    const activeEl = slideEls[currentIndex];
    activeEl.scrollTop = 0;
    // Reiniciar animaciones CSS escalonadas
    activeEl.classList.remove("is-active");
    void activeEl.offsetWidth;
    activeEl.classList.add("is-active");

    const spec = SLIDE_SPECS[currentIndex];
    applyTheme(spec.theme);
    updateGridActive();
    updateProgressVisuals(0, true);
    runSlideEntryEffects(spec, activeEl);

    desktopPrev.disabled = currentIndex === 0;
    desktopNext.disabled = currentIndex === SLIDE_SPECS.length - 1;
  }

  function next() {
    if (currentIndex < SLIDE_SPECS.length - 1) goTo(currentIndex + 1);
  }

  function prev() {
    if (currentIndex > 0) goTo(currentIndex - 1);
  }

  // Loop de progreso automático
  function tickProgress(now) {
    const spec = SLIDE_SPECS[currentIndex];
    const dur = WRAPPED_CONFIG.slideDurations[spec.id];

    if (autoPlayEnabled && !isHolding && !isModalOpen && !isReadingScroll && dur !== null && currentIndex < SLIDE_SPECS.length - 1) {
      const dt = Math.min(now - lastTickTime, 250);
      elapsedProgress += dt;
      const ratio = elapsedProgress / dur;
      updateProgressVisuals(ratio);
      if (ratio >= 1) {
        next();
      }
    }

    lastTickTime = now;
    rafId = requestAnimationFrame(tickProgress);
  }

  let gridTrigger = null;

  function toggleGrid(force) {
    const shouldOpen = typeof force === "boolean" ? force : !isModalOpen;
    if (shouldOpen === isModalOpen) return;
    isModalOpen = shouldOpen;

    if (isModalOpen) gridTrigger = document.activeElement;
    gridModal.classList.toggle("is-open", isModalOpen);
    gridModal.setAttribute("aria-hidden", String(!isModalOpen));

    if (isModalOpen) {
      document.getElementById("closeGridBtn").focus();
    } else if (gridTrigger && typeof gridTrigger.focus === "function") {
      gridTrigger.focus();
      gridTrigger = null;
    }
  }

  // Eventos de UI
  document.getElementById("startBtn").addEventListener("click", (ev) => {
    ev.stopPropagation();
    const ok = YouTubeAudio.play();
    if (!ok && YouTubeAudio.getState().hasError) {
      showToast(
        YouTubeAudio.getState().isFileProtocol
          ? "Abre la página con Live Server o desde GitHub Pages para reproducir el MP3."
          : "No se pudo cargar el archivo MP3. Revisa assets/audio/cancion.mp3."
      , 5000);
    }
    burstConfetti(34, 0.5, 0.45);
    next();
  });

  document.getElementById("tapPrev").addEventListener("click", prev);
  document.getElementById("tapNext").addEventListener("click", next);
  desktopPrev.addEventListener("click", prev);
  desktopNext.addEventListener("click", next);

  document.getElementById("gridBtn").addEventListener("click", (ev) => {
    ev.stopPropagation();
    toggleGrid(true);
  });
  document.getElementById("closeGridBtn").addEventListener("click", () => toggleGrid(false));

  autoPlayToggle.addEventListener("click", (ev) => {
    ev.stopPropagation();
    autoPlayEnabled = !autoPlayEnabled;
    autoPlayToggle.classList.toggle("is-paused", !autoPlayEnabled);
    showToast(autoPlayEnabled ? "Avance automático activo" : "Avance automático en pausa", 1800);
  });

  // Botones internos delegados
  viewport.addEventListener("click", async (ev) => {
    const flipBtn = ev.target.closest(".flip-card");
    if (flipBtn) {
      ev.stopPropagation();
      const flipped = flipBtn.classList.toggle("is-flipped");
      flipBtn.setAttribute("aria-pressed", String(flipped));
      if (flipped) {
        const rect = flipBtn.getBoundingClientRect();
        const frameRect = frame.getBoundingClientRect();
        const rx = (rect.left + rect.width / 2 - frameRect.left) / frameRect.width;
        const ry = (rect.top + rect.height / 2 - frameRect.top) / frameRect.height;
        burstConfetti(22, rx, ry);
      }
      return;
    }

    if (ev.target.closest("[data-go-next]")) {
      ev.stopPropagation();
      next();
      return;
    }

    const jumpBtn = ev.target.closest("[data-jump-slide]");
    if (jumpBtn) {
      ev.stopPropagation();
      goTo(Number(jumpBtn.dataset.jumpSlide));
      return;
    }

    if (ev.target.closest("#restartBtn")) {
      ev.stopPropagation();
      summaryConfettiShown = false;
      goTo(0);
      return;
    }

    if (ev.target.closest("#songPlayBtn")) {
      ev.stopPropagation();
      handleAudioToggle();
      return;
    }

    if (ev.target.closest("#saveCounterStoryBtn")) {
      ev.stopPropagation();
      showToast("Generando imagen para Stories…", 1600);
      const res = await StoryExporter.downloadCounterStory();
      if (res.ok) {
        showToast(
          res.usedFallback
            ? "Imagen guardada (para incluir tu foto, ábrela desde GitHub Pages)."
            : "Descarga iniciada: imagen para tus Stories 💜",
          5000
        );
      } else {
        showToast("No se pudo exportar la imagen en este navegador. Revisa permisos de descarga.", 5000);
      }
      return;
    }

    if (ev.target.closest("#saveSummaryStoryBtn")) {
      ev.stopPropagation();
      showToast("Creando resumen para Stories…", 1600);
      const res = await StoryExporter.downloadSummaryStory();
      if (res.ok) {
        showToast(
          res.usedFallback
            ? "Resumen guardado (para incluir tus fotos, ábrelo desde GitHub Pages)."
            : "Descarga iniciada: resumen para tus Stories 💜",
          5000
        );
      } else {
        showToast("No se pudo exportar la imagen en este navegador. Revisa permisos de descarga.", 5000);
      }
    }
  });

  function handleAudioToggle() {
    const res = YouTubeAudio.toggle();
    if (!res.ok) {
      showToast(
        res.reason === "file-protocol"
          ? "El audio local no funciona al abrir el HTML directamente. Usa Live Server o GitHub Pages."
          : "No se pudo cargar el MP3. Revisa assets/audio/cancion.mp3.",
        5000
      );
    } else if (res.state === "loading") {
      showToast(`Cargando «${WRAPPED_CONFIG.song.title}»…`, 1800);
    }
  }

  audioPill.addEventListener("click", (ev) => {
    ev.stopPropagation();
    handleAudioToggle();
  });

  // Sincronizar UI con estado del reproductor de YouTube
  YouTubeAudio.onChange(({ isPlaying, isReady, hasError, isLoading, isFileProtocol }) => {
    audioPill.classList.toggle("is-playing", isPlaying);
    audioPill.classList.toggle("is-idle", !isPlaying);
    audioPillLabel.textContent = isPlaying
      ? "Sonando"
      : (hasError ? (isFileProtocol ? "Usa servidor" : "Sin audio") : (isLoading ? "Cargando" : (isReady ? "Pausado" : "Música")));

    const vinyl = document.getElementById("vinylDisc");
    const viz = document.getElementById("songVisualizer");
    const songBtn = document.getElementById("songPlayBtn");
    const ytNote = document.getElementById("ytNote");

    if (vinyl) vinyl.classList.toggle("is-spinning", isPlaying);
    if (viz) viz.classList.toggle("is-playing", isPlaying);
    if (songBtn) songBtn.textContent = isPlaying ? "⏸ Pausar canción" : "♫ Reproducir canción";
    if (ytNote) ytNote.hidden = !hasError;
  });

  // Swipe horizontal en móvil
  let touchStartX = 0;
  let touchStartY = 0;
  let holdTimeout = null;

  frame.addEventListener("touchstart", (ev) => {
    if (ev.target.closest("button, a, .flip-card, .grid-modal")) return;
    const t = ev.touches[0];
    touchStartX = t.clientX;
    touchStartY = t.clientY;
    const activeSlide = slideEls[currentIndex];
    if (activeSlide && activeSlide.scrollHeight > activeSlide.clientHeight) return;

    holdTimeout = setTimeout(() => {
      isHolding = true;
      holdIndicator.classList.add("is-visible");
    }, 220);
  }, { passive: true });

  frame.addEventListener("touchmove", (ev) => {
    if (!ev.touches[0]) return;
    const t = ev.touches[0];
    const dx = Math.abs(t.clientX - touchStartX);
    const dy = Math.abs(t.clientY - touchStartY);
    if (dx > 12 || dy > 12) {
      clearTimeout(holdTimeout);
      if (isHolding) {
        isHolding = false;
        holdIndicator.classList.remove("is-visible");
      }
    }
  }, { passive: true });

  frame.addEventListener("touchend", (ev) => {
    clearTimeout(holdTimeout);
    if (isHolding) {
      isHolding = false;
      holdIndicator.classList.remove("is-visible");
      return;
    }
    if (ev.target.closest("button, a, .flip-card, .grid-modal")) return;

    const t = ev.changedTouches[0];
    const dx = t.clientX - touchStartX;
    const dy = t.clientY - touchStartY;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) next();
      else prev();
    }
  }, { passive: true });

  frame.addEventListener("touchcancel", () => {
    clearTimeout(holdTimeout);
    isHolding = false;
    holdIndicator.classList.remove("is-visible");
  });

  // Navegación por teclado en escritorio
  document.addEventListener("keydown", (ev) => {
    if (isModalOpen) {
      if (ev.key === "Escape") {
        toggleGrid(false);
        return;
      }
      if (ev.key === "Tab") {
        const focusable = Array.from(
          gridModal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        ).filter((el) => !el.hidden);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (ev.key === "ArrowRight") next();
    else if (ev.key === "ArrowLeft") prev();
    else if (ev.key === " ") {
      ev.preventDefault();
      autoPlayEnabled = !autoPlayEnabled;
      autoPlayToggle.classList.toggle("is-paused", !autoPlayEnabled);
    }
  });

  // Inicialización
  bindPhotoFallbacks();
  initSparkles();
  RelationshipCounter.startLiveTick();
  YouTubeAudio.init();
  goTo(0);
  lastTickTime = performance.now();
  rafId = requestAnimationFrame(tickProgress);
})();

/* =========================================================
   GENERADOR DE IMAGEN PARA INSTAGRAM STORIES (1080 × 1920)
   Exporta PNG reales para el contador y para el resumen final.
   ========================================================= */

const StoryExporter = (() => {
  const W = 1080;
  const H = 1920;

  function loadImage(src) {
    return new Promise((resolve) => {
      if (!src) return resolve(null);
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const imgRatio = img.width / img.height;
    const boxRatio = w / h;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (imgRatio > boxRatio) {
      sw = img.height * boxRatio;
      sx = (img.width - sw) / 2;
    } else {
      sh = img.width / boxRatio;
      sy = (img.height - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function drawBackground(ctx) {
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#14072b");
    bg.addColorStop(0.5, "#3b0d75");
    bg.addColorStop(1, "#1a0938");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Orbes morados estilo Wrapped
    const g1 = ctx.createRadialGradient(220, 260, 40, 220, 260, 560);
    g1.addColorStop(0, "rgba(168, 85, 247, 0.52)");
    g1.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, W, H);

    const g2 = ctx.createRadialGradient(890, 1520, 60, 890, 1520, 580);
    g2.addColorStop(0, "rgba(236, 72, 153, 0.36)");
    g2.addColorStop(1, "rgba(236, 72, 153, 0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, H);

    // Cintas curvas sutiles
    ctx.save();
    ctx.strokeStyle = "rgba(233, 213, 255, 0.08)";
    ctx.lineWidth = 54;
    ctx.beginPath();
    ctx.arc(-80, -40, 620, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(244, 114, 182, 0.07)";
    ctx.beginPath();
    ctx.arc(1140, 1880, 660, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function wrapLines(ctx, text, maxWidth) {
    const words = text.split(" ");
    const lines = [];
    let current = "";
    for (const word of words) {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && current) {
        lines.push(current);
        current = word;
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  async function downloadCanvas(canvas, filename, onFallback) {
    try {
      const blob = await new Promise((resolve, reject) => {
        try {
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("toBlob empty"))), "image/png");
        } catch (err) {
          reject(err);
        }
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      const supportsDownload = "download" in a;
      return { ok: supportsDownload, usedFallback: false };
    } catch (_) {
      if (typeof onFallback === "function") {
        return onFallback();
      }
      return { ok: false, usedFallback: false };
    }
  }

  async function buildCounterCanvas(withPhoto = true) {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const e = RelationshipCounter.getElapsed();

    drawBackground(ctx);

    ctx.textAlign = "center";
    ctx.fillStyle = "#e9d5ff";
    ctx.font = "800 30px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("NUESTRO 2026", W / 2, 190);

    // Avatar circular
    const cx = W / 2, cy = 395, r = 138;
    const ring = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ring.addColorStop(0, "#d8b4fe");
    ring.addColorStop(1, "#ec4899");
    ctx.fillStyle = ring;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    const portada = withPhoto ? await loadImage(WRAPPED_CONFIG.photos.portada) : null;
    if (portada) {
      drawCoverImage(ctx, portada, cx - r, cy - r, r * 2, r * 2);
    } else {
      ctx.fillStyle = "#4c1d95";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = "#f5d0fe";
      ctx.font = "700 100px system-ui, sans-serif";
      ctx.fillText("♥", cx, cy + 36);
    }
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "italic 600 84px 'Playfair Display', Georgia, serif";
    ctx.fillText("Llevamos juntos…", W / 2, 690);

    const units = [
      { v: String(e.years), l: "AÑOS" },
      { v: String(e.months), l: "MESES" },
      { v: String(e.days), l: "DÍAS" },
      { v: String(e.hours).padStart(2, "0"), l: "HORAS" },
      { v: String(e.minutes).padStart(2, "0"), l: "MINUTOS" },
      { v: String(e.seconds).padStart(2, "0"), l: "SEGUNDOS" }
    ];

    const tileW = 280, tileH = 260, gap = 36;
    const startX = (W - (tileW * 3 + gap * 2)) / 2;
    const startY = 780;

    units.forEach((u, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = startX + col * (tileW + gap);
      const y = startY + row * (tileH + gap);

      roundRect(ctx, x, y, tileW, tileH, 38);
      ctx.fillStyle = "rgba(255,255,255,0.11)";
      ctx.fill();
      ctx.strokeStyle = "rgba(233,213,255,0.34)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 96px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(u.v, x + tileW / 2, y + 148);

      ctx.fillStyle = "#ddd6fe";
      ctx.font = "700 24px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(u.l, x + tileW / 2, y + 206);
    });

    ctx.fillStyle = "#e9d5ff";
    ctx.font = "500 38px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(WRAPPED_CONFIG.startDateLabel, W / 2, 1465);

    ctx.fillStyle = "#f5d0fe";
    ctx.font = "700 36px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(`${e.totalDays} días juntos · Para ti, ${WRAPPED_CONFIG.partnerName}`, W / 2, 1550);

    ctx.fillStyle = "rgba(221, 214, 254, 0.72)";
    ctx.font = "600 28px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(`De parte de ${WRAPPED_CONFIG.yourName} · ♫ ${WRAPPED_CONFIG.song.title}`, W / 2, 1790);

    return canvas;
  }

  async function buildSummaryCanvas(withPhotos = true) {
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");
    const e = RelationshipCounter.getElapsed();

    drawBackground(ctx);

    // Marco tarjeta interior
    roundRect(ctx, 64, 88, W - 128, H - 176, 54);
    ctx.fillStyle = "rgba(19, 8, 42, 0.56)";
    ctx.fill();
    ctx.strokeStyle = "rgba(233, 213, 255, 0.34)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = "center";

    // Avatar
    const cx = W / 2, cy = 248, r = 92;
    const ring = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ring.addColorStop(0, "#d8b4fe");
    ring.addColorStop(1, "#ec4899");
    ctx.fillStyle = ring;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    const portada = withPhotos ? await loadImage(WRAPPED_CONFIG.photos.portada) : null;
    if (portada) {
      drawCoverImage(ctx, portada, cx - r, cy - r, r * 2, r * 2);
    } else {
      ctx.fillStyle = "#4c1d95";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
      ctx.fillStyle = "#f5d0fe";
      ctx.font = "700 72px system-ui, sans-serif";
      ctx.fillText("♥", cx, cy + 25);
    }
    ctx.restore();

    ctx.fillStyle = "#e9d5ff";
    ctx.font = "800 24px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("NUESTRO 2026", W / 2, 404);

    ctx.fillStyle = "#ffffff";
    ctx.font = "600 66px 'Playfair Display', Georgia, serif";
    ctx.fillText(`Para ti, ${WRAPPED_CONFIG.partnerName}`, W / 2, 480);

    // Píldora contador
    roundRect(ctx, 130, 524, W - 260, 108, 28);
    ctx.fillStyle = "rgba(255,255,255,0.1)";
    ctx.fill();
    ctx.strokeStyle = "rgba(221,214,254,0.28)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 34px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(RelationshipCounter.formatLongSummary(e), W / 2, 574);
    ctx.fillStyle = "#d8b4fe";
    ctx.font = "500 24px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(WRAPPED_CONFIG.startDateLabel, W / 2, 611);

    // 3 KPIs
    const kpis = [
      { v: String(e.totalDays), l: "días juntos" },
      { v: String(WRAPPED_CONFIG.stats.photosCount), l: "fotos juntos" },
      { v: String(WRAPPED_CONFIG.stats.kissesCount), l: "besos (aprox.)" }
    ];
    const kw = 248, kh = 148, kg = 28;
    const kx0 = (W - (kw * 3 + kg * 2)) / 2;
    kpis.forEach((k, idx) => {
      const x = kx0 + idx * (kw + kg);
      roundRect(ctx, x, 672, kw, kh, 28);
      ctx.fillStyle = "rgba(168, 85, 247, 0.22)";
      ctx.fill();
      ctx.strokeStyle = "rgba(233, 213, 255, 0.28)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 58px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(k.v, x + kw / 2, 748);
      ctx.fillStyle = "#ddd6fe";
      ctx.font = "600 23px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(k.l, x + kw / 2, 792);
    });

    // Canción
    roundRect(ctx, 130, 860, W - 260, 74, 37);
    ctx.fillStyle = "rgba(217, 70, 239, 0.25)";
    ctx.fill();
    ctx.strokeStyle = "rgba(240, 171, 252, 0.42)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 28px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(`♫ ${WRAPPED_CONFIG.song.title} · ${WRAPPED_CONFIG.song.artists}`, W / 2, 907);

    // Mini galería 5 meses
    ctx.textAlign = "left";
    ctx.fillStyle = "#e9d5ff";
    ctx.font = "800 22px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("NUESTROS 5 MESES EN FOTOS", 130, 1002);

    const mw = 152, mh = 186, mg = 15;
    const mx0 = (W - (mw * 5 + mg * 4)) / 2;
    for (let i = 0; i < WRAPPED_CONFIG.memories.length; i++) {
      const m = WRAPPED_CONFIG.memories[i];
      const x = mx0 + i * (mw + mg);
      const y = 1028;

      ctx.save();
      roundRect(ctx, x, y, mw, mh, 20);
      ctx.clip();
      const img = withPhotos ? await loadImage(m.image) : null;
      if (img) {
        drawCoverImage(ctx, img, x, y, mw, mh);
      } else {
        ctx.fillStyle = "#4c1d95";
        ctx.fillRect(x, y, mw, mh);
        ctx.textAlign = "center";
        ctx.fillStyle = "#f5d0fe";
        ctx.font = "700 42px system-ui, sans-serif";
        ctx.fillText("♥", x + mw / 2, y + mh / 2 + 14);
      }
      ctx.restore();

      roundRect(ctx, x, y, mw, mh, 20);
      ctx.strokeStyle = "rgba(233,213,255,0.34)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.fillStyle = "#e9d5ff";
      ctx.font = "800 20px 'Plus Jakarta Sans', system-ui, sans-serif";
      ctx.fillText(m.shortMonth, x + mw / 2, y + mh + 34);
    }

    // Caja de highlights
    roundRect(ctx, 130, 1290, W - 260, 270, 32);
    ctx.fillStyle = "rgba(10, 4, 24, 0.5)";
    ctx.fill();
    ctx.strokeStyle = "rgba(221,214,254,0.22)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#f0abfc";
    ctx.font = "800 21px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("NUESTRA FRASE", 168, 1344);
    ctx.fillStyle = "#ffffff";
    ctx.font = "500 28px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("«Te amo de aquí a la luna en pasos de tortuga»", 168, 1388);

    ctx.fillStyle = "#f0abfc";
    ctx.font = "800 21px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("PLANES PARA EL 2027", 168, 1460);
    ctx.fillStyle = "#f5f3ff";
    ctx.font = "500 26px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText("Día sin relojes · Escapada sin celulares · Álbum impreso", 168, 1504);

    // Frase final de la carta
    ctx.textAlign = "center";
    ctx.fillStyle = "#f5d0fe";
    ctx.font = "italic 600 36px 'Playfair Display', Georgia, serif";
    const lines = wrapLines(ctx, WRAPPED_CONFIG.letter.highlightQuote, W - 260);
    lines.forEach((line, i) => {
      ctx.fillText(line, W / 2, 1638 + i * 48);
    });

    ctx.fillStyle = "rgba(221, 214, 254, 0.78)";
    ctx.font = "600 26px 'Plus Jakarta Sans', system-ui, sans-serif";
    ctx.fillText(`Hecho con amor por ${WRAPPED_CONFIG.yourName} · Nuestro 2026`, W / 2, 1768);

    return canvas;
  }

  async function downloadCounterStory() {
    const c = await buildCounterCanvas(true);
    return downloadCanvas(c, "nuestro-2026-contador-story.png", async () => {
      const clean = await buildCounterCanvas(false);
      const res = await downloadCanvas(clean, "nuestro-2026-contador-story.png");
      return { ...res, usedFallback: true };
    });
  }

  async function downloadSummaryStory() {
    const c = await buildSummaryCanvas(true);
    return downloadCanvas(c, "nuestro-2026-resumen-story.png", async () => {
      const clean = await buildSummaryCanvas(false);
      const res = await downloadCanvas(clean, "nuestro-2026-resumen-story.png");
      return { ...res, usedFallback: true };
    });
  }

  return {
    downloadCounterStory,
    downloadSummaryStory
  };
})();

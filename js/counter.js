/* =========================================================
   CONTADOR EN VIVO Y ANIMACIÓN DE CIFRAS
   Calcula años, meses, días, horas, minutos y segundos reales
   desde WRAPPED_CONFIG.startDateISO.
   ========================================================= */

const RelationshipCounter = (() => {
  const parsedStart = new Date(WRAPPED_CONFIG.startDateISO);
  const start = Number.isNaN(parsedStart.getTime()) ? new Date("2000-01-01T00:00:00-05:00") : parsedStart;

  function getElapsed(now = new Date()) {
    if (now < start) {
      return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 };
    }

    const totalMs = now.getTime() - start.getTime();
    const toCol = (d) => new Date(d.getTime() - 5 * 3600000);
    const s = toCol(start);
    const n = toCol(now);
    const startColDay = Date.UTC(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate());
    const nowColDay = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
    const totalDays = Math.max(0, Math.floor((nowColDay - startColDay) / 86400000));

    // Usar hora local de Colombia (UTC-5) para cálculo consistente sin importar zona horaria del dispositivo
    let years = n.getUTCFullYear() - s.getUTCFullYear();
    let months = n.getUTCMonth() - s.getUTCMonth();
    let days = n.getUTCDate() - s.getUTCDate();
    let hours = n.getUTCHours() - s.getUTCHours();
    let minutes = n.getUTCMinutes() - s.getUTCMinutes();
    let seconds = n.getUTCSeconds() - s.getUTCSeconds();

    if (seconds < 0) {
      seconds += 60;
      minutes -= 1;
    }
    if (minutes < 0) {
      minutes += 60;
      hours -= 1;
    }
    if (hours < 0) {
      hours += 24;
      days -= 1;
    }
    if (days < 0) {
      const daysInPrevMonth = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), 0)).getUTCDate();
      days += daysInPrevMonth;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    return { years, months, days, hours, minutes, seconds, totalDays };
  }

  function formatDaysLabel(now = new Date()) {
    const colNow = new Date(now.getTime() - 5 * 3600000);
    return colNow.getUTCFullYear() === WRAPPED_CONFIG.year
      ? "días juntos este año"
      : "días juntos y contando";
  }

  function pad2(num) {
    return String(num).padStart(2, "0");
  }

  function formatLongSummary(e) {
    const yTxt = e.years === 1 ? "año" : "años";
    const mTxt = e.months === 1 ? "mes" : "meses";
    const dTxt = e.days === 1 ? "día" : "días";
    return `${e.years} ${yTxt} · ${e.months} ${mTxt} · ${e.days} ${dTxt}`;
  }

  function updateDOM() {
    const e = getElapsed();
    const set = (selector, val) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.textContent = val;
      });
    };

    set("[data-live-years]", e.years);
    set("[data-live-months]", e.months);
    set("[data-live-days]", e.days);
    set("[data-live-hours]", pad2(e.hours));
    set("[data-live-minutes]", pad2(e.minutes));
    set("[data-live-seconds]", pad2(e.seconds));
    set("[data-live-total-days]", e.totalDays);
    set("[data-live-total-days-label]", formatDaysLabel());
    set("[data-live-summary-line]", formatLongSummary(e));
  }

  function animateCountUp(el, target, duration = 1150) {
    const startVal = 0;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = current.toLocaleString("es-CO");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(step);
  }

  let timerId = null;

  function startLiveTick() {
    updateDOM();
    if (timerId) clearInterval(timerId);
    timerId = setInterval(updateDOM, 1000);
  }

  return {
    getElapsed,
    formatLongSummary,
    formatDaysLabel,
    updateDOM,
    animateCountUp,
    startLiveTick
  };
})();

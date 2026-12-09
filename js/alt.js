(() => {
  const clockEl = document.getElementById("berlin-clock");
  const overlay = document.getElementById("overlay");
  const root = document.documentElement;

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Berlin",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const tickClock = () => {
    if (clockEl) clockEl.textContent = formatter.format(new Date());
  };
  tickClock();
  window.setInterval(tickClock, 1000);

  let ticking = false;

  // 0 while the type covers the collage, 1 once the last text block has scrolled past
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    const textEnd = overlay.offsetHeight - document.querySelector(".reveal-spacer").offsetHeight;
    const start = textEnd - vh * 0.9;
    const reveal = Math.min(1, Math.max(0, (window.scrollY - start) / (vh * 0.7)));
    root.style.setProperty("--reveal", reveal.toFixed(3));
    document.body.classList.toggle("is-revealed", reveal > 0.6);
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();

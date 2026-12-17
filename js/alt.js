(() => {
  document.documentElement.classList.add("js");

  const clockEl = document.getElementById("berlin-clock");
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

  const fitBlocks = document.querySelectorAll(".txt--fit");
  const fitText = () => {
    fitBlocks.forEach((el) => {
      let size = el.clientHeight;
      el.style.fontSize = `${size}px`;
      while (
        size > 8 &&
        (el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth)
      ) {
        size -= 1;
        el.style.fontSize = `${size}px`;
      }
    });
  };
  fitText();
  document.fonts?.ready.then(fitText);
  window.addEventListener("resize", fitText);

  const items = document.querySelectorAll(".poster > .txt, .poster > .cell");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );

  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
    observer.observe(el);
  });
})();

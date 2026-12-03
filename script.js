(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Tools list
  const S = ["TypeScript","Python","React","Next.js","Node.js","FastAPI","PostgreSQL","pgvector","Redis","Kafka","LiveKit","WebRTC","Claude","OpenAI","LangChain","LangGraph","LlamaIndex","MCP","RAG","n8n","Docker","AWS","Azure","GitHub Actions","OpenTelemetry","Arize Phoenix","Langfuse","Grafana + Loki","Figma","Mixpanel"];
  const stack = document.getElementById("stack");
  if (stack) stack.innerHTML = S.map(s => `<span>${s}</span>`).join("");

  // Nav border on scroll
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active section in nav
  const links = [...document.querySelectorAll(".nav nav a")];
  const secObs = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["how", "work", "building", "talk"].forEach(id => { const el = document.getElementById(id); if (el) secObs.observe(el); });

  // Reveal tiles with a gentle stagger per batch
  const tiles = [...document.querySelectorAll(".tile")];
  if (reduce || !("IntersectionObserver" in window)) {
    tiles.forEach(t => t.classList.add("in"));
  } else {
    tiles.forEach(t => t.classList.add("reveal"));
    const obs = new IntersectionObserver(entries => {
      const batch = entries.filter(e => e.isIntersecting).map(e => e.target);
      batch.forEach((t, i) => {
        t.style.setProperty("--d", (i * 0.08) + "s");
        t.classList.add("in");
        t.addEventListener("transitionend", function done(ev) {
          if (ev.propertyName !== "opacity") return;
          t.classList.add("settled");
          t.removeEventListener("transitionend", done);
        });
        obs.unobserve(t);
        onSeen(t);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    tiles.forEach(t => obs.observe(t));
  }
  if (reduce) tiles.forEach(onSeen);

  function onSeen(t) {
    if (t.querySelector("#checks")) tickChecks();
    if (t.querySelector("#bars")) document.getElementById("bars").classList.add("go");
    t.querySelectorAll(".count").forEach(countUp);
    if (t.querySelector("#steps")) runLoop();
  }

  // PRD checklist ticks in order
  function tickChecks() {
    const items = [...document.querySelectorAll("#checks li")];
    items.forEach((li, i) => setTimeout(() => li.classList.add("done"), reduce ? 0 : 500 + i * 380));
  }

  // Count-up numbers
  function countUp(el) {
    const to = +el.dataset.to, suf = el.dataset.suffix || "";
    if (reduce || !to) { el.textContent = to + suf; return; }
    const dur = 1400, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // The loop: highlight one step at a time, pause on hover
  let loopStarted = false;
  function runLoop() {
    if (loopStarted) return; loopStarted = true;
    const items = [...document.querySelectorAll("#steps li")];
    const fill = document.getElementById("rail-fill");
    let i = 0, paused = false;
    const show = k => {
      items.forEach((li, j) => li.classList.toggle("on", j === k));
      fill.style.width = ((k + 1) / items.length * 100) + "%";
    };
    show(0);
    items.forEach((li, k) => {
      li.addEventListener("mouseenter", () => { paused = true; i = k; show(k); });
      li.addEventListener("mouseleave", () => { paused = false; });
    });
    if (reduce) return;
    setInterval(() => { if (!paused && !document.hidden) { i = (i + 1) % items.length; show(i); } }, 1800);
  }
})();

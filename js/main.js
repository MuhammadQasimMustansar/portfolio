/* =====================================================================
   Portfolio renderer — vanilla JS, no build step, works from file://
===================================================================== */
(function () {
  "use strict";

  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Tiny safe element builder (never injects raw HTML from data). */
  function el(tag, props = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach((c) => c != null && n.append(c.nodeType ? c : document.createTextNode(c)));
    return n;
  }
  const NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs = {}, text) {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (text) n.textContent = text;
    return n;
  }
  const ico = (path) => {
    const s = svg("svg", { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
    s.append(svg("path", { d: path }));
    return s;
  };
  const ICONS = {
    github: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.5s-1.1-.3-3.7 1.4a12.8 12.8 0 0 0-6.7 0C6.7 2.8 5.6 3.1 5.6 3.1a4.8 4.8 0 0 0-.1 3.5A5.2 5.2 0 0 0 4 10.2c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.6V22",
    linkedin: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
    mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6",
    pin: "M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0zM12 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
    external: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3",
    check: "M20 6 9 17l-5-5"
  };

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");
  function syncThemeBtn() {
    const dark = root.dataset.theme !== "light";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = dark ? "#0a0e17" : "#f6f8fc";
  }
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("qm-theme-v2", root.dataset.theme); } catch (e) {}
    syncThemeBtn();
  });
  syncThemeBtn();

  /* ---------- Hero ---------- */
  $("#year").textContent = new Date().getFullYear();

  const photo = $("#profile-image");
  const photoFallback = $("#profile-fallback");
  if (photo) {
    photo.src = D.profileImage;
    photo.addEventListener("error", () => {
      photo.hidden = true;
      if (photoFallback) {
        photoFallback.hidden = false;
        photoFallback.textContent = D.initials || "QM";
      }
    });
  }

  const resume = $("#resume-link");
  if (resume) resume.href = D.resume;

  // Social links in hero ([data-social])
  const C = D.contact;
  $$("[data-social]").forEach((link) => {
    const platform = link.dataset.social;
    const value = C[platform];
    if (!value) {
      link.hidden = true;
      return;
    }
    if (platform === "email") {
      link.href = `mailto:${value}`;
    } else {
      link.href = value;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.hidden = false;
  });

  /* ---------- About ---------- */
  $("#about-text").append(...D.about.map((p) => el("p", { text: p })));
  $("#focus-list").append(...D.focusAreas.map((f, i) =>
    el("div", { class: "focus" }, el("span", { class: "focus-n", text: String(i + 1).padStart(2, "0") }),
      el("div", {}, el("h3", { text: f.title }), el("p", { text: f.text })))));

  /* ---------- Skills ---------- */
  const tabs = $("#tool-tabs"), grid = $("#tools-grid"), blurb = $("#tool-blurb");
  function toolCard([name, slug, color]) {
    const img = el("img", { src: `https://cdn.simpleicons.org/${slug}/${color}`, alt: "", loading: "lazy", width: 28, height: 28 });
    const tile = el("span", { class: "tool-ico" }, img);
    img.addEventListener("error", () => { img.remove(); tile.textContent = name.slice(0, 2); tile.classList.add("tool-ico-text"); });
    return el("div", { class: "tool-card" }, tile, el("span", { class: "tool-name", text: name }));
  }
  function showTools(id) {
    const g = D.tools.find((x) => x.id === id);
    $$("button", tabs).forEach((b) => { const on = b.dataset.id === id; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    blurb.textContent = g.blurb;
    grid.replaceChildren(...g.items.map(toolCard));
    grid.setAttribute("aria-labelledby", "tab-" + id);
  }
  D.tools.forEach((g) => {
    tabs.append(el("button", {
      type: "button", role: "tab", id: "tab-" + g.id, "data-id": g.id, "aria-selected": "false",
      onclick: () => showTools(g.id),
      onkeydown: (e) => {
        const i = D.tools.findIndex((x) => x.id === g.id);
        const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (n === null) return;
        const next = D.tools[(n + D.tools.length) % D.tools.length].id;
        showTools(next); $("#tab-" + next).focus();
      }
    }, g.label, el("span", { class: "tab-count", text: String(g.items.length) })));
  });
  showTools(D.tools[0].id);

  /* ---------- Timelines ---------- */
  function tags(list) { return el("ul", { class: "tags" }, list.map((t) => el("li", { text: t }))); }

  $("#experience-list").append(...D.experience.map((x) =>
    el("article", { class: "tl-item reveal" },
      el("div", { class: "tl-dot" }),
      el("div", { class: "card" },
        el("div", { class: "tl-top" },
          el("div", {}, el("span", { class: "chip", text: x.type }), el("h3", { text: x.title }), el("h4", { text: x.org })),
          el("div", { class: "tl-meta" },
            x.date ? el("span", { class: "tl-date", text: x.date }) : null,
            x.status ? el("span", { class: "status", text: x.status }) : null)),
        el("p", { class: "lead", text: x.summary }),
        el("ul", { class: "checks" }, x.points.map((p) => el("li", { text: p }))),
        x.milestones.length ? el("div", { class: "milestones" },
          el("h5", { text: "Training milestones" }),
          el("ol", {}, x.milestones.map((m) => el("li", {}, el("span", { text: m.label }), m.date ? el("time", { text: m.date }) : el("time", { class: "tbd", text: "Date to be added" }))))) : null,
        tags(x.tags)))));

  $("#education-list").append(...D.education.map((x) => {
    const range = [x.start, x.end].filter(Boolean).join(" — ");
    return el("article", { class: "tl-item reveal" },
      el("div", { class: "tl-dot" }),
      el("div", { class: "card" },
        el("div", { class: "tl-top" },
          el("div", {}, el("h3", { text: x.degree }), el("h4", { text: x.institution }), el("p", { class: "muted", text: x.detail })),
          el("div", { class: "tl-meta" }, range ? el("span", { class: "tl-date", text: range }) : null, el("span", { class: "status", text: x.status }))),
        el("h5", { class: "mini-h", text: "Focus areas" }), tags(x.focus)));
  }));

  /* ---------- Projects ---------- */
  let diagramSequence = 0;
  function diagram(nodes) {
    // Responsive flow diagram: wraps into rows of up to 4 boxes
    const perRow = 3, bw = 190, bh = 54, gx = 46, gy = 44, pad = 12;
    const rows = Math.ceil(nodes.length / perRow);
    const W = perRow * bw + (perRow - 1) * gx + pad * 2, H = rows * bh + (rows - 1) * gy + pad * 2;
    const s = svg("svg", { viewBox: `0 0 ${W} ${H}`, class: "diagram", role: "img", "aria-label": "Architecture: " + nodes.join(", then ") });
    const markerId = "diagram-arrow-" + (++diagramSequence);
    const defs = svg("defs"), m = svg("marker", { id: markerId, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" });
    m.append(svg("path", { d: "M0 0L10 5L0 10z", class: "d-arrow" })); defs.append(m); s.append(defs);
    const pos = (i) => { const r = Math.floor(i / perRow); let c = i % perRow; if (r % 2) c = perRow - 1 - c; return [pad + c * (bw + gx), pad + r * (bh + gy)]; };
    nodes.forEach((label, i) => {
      const [x, y] = pos(i);
      if (i < nodes.length - 1) {
        const [nx, ny] = pos(i + 1);
        let d;
        if (ny === y) d = nx > x ? `M${x + bw} ${y + bh / 2}H${nx - 2}` : `M${x} ${y + bh / 2}H${nx + bw + 2}`;
        else d = `M${x + bw / 2} ${y + bh}V${ny - 2}`;
        s.append(svg("path", { d, class: "d-line", "marker-end": `url(#${markerId})` }));
      }
      const g = svg("g");
      g.append(svg("rect", { x, y, width: bw, height: bh, rx: 10, class: "d-box" }));
      g.append(svg("text", { x: x + 12, y: y + 17, class: "d-num" }, String(i + 1).padStart(2, "0")));
      // wrap label into max 2 lines
      const words = label.split(" "), lines = [""];
      words.forEach((w) => { const l = lines[lines.length - 1]; if ((l + " " + w).trim().length > 22 && lines.length < 2) lines.push(w); else lines[lines.length - 1] = (l + " " + w).trim(); });
      lines.forEach((ln, k) => g.append(svg("text", { x: x + 12, y: y + 33 + k * 14 - (lines.length === 1 ? 4 : 0), class: "d-label" }, ln)));
      s.append(g);
    });
    return s;
  }

  const modal = $("#project-modal"), modalBody = $("#modal-body");
  let lastFocus = null;

  function linkBtns(p, cls = "") {
    const out = [];
    if (p.github) out.push(el("a", { href: p.github, class: "btn btn-ghost btn-sm " + cls, target: "_blank", rel: "noopener noreferrer" }, ico(ICONS.github), "GitHub"));
    if (p.demo) out.push(el("a", { href: p.demo, class: "btn btn-ghost btn-sm " + cls, target: "_blank", rel: "noopener noreferrer" }, ico(ICONS.external), "Live demo"));
    return out;
  }

  function shots(p) {
    if (!p.screenshots.length) {
      return el("div", { class: "shot-empty" }, el("strong", { text: "Screenshots coming soon" }), el("span", { text: "Add images to assets/projects/ and list them in data.js." }));
    }
    return el("div", { class: "shots" }, p.screenshots.map((src, i) => el("img", { src, alt: `${p.name} screenshot ${i + 1}`, loading: "lazy" })));
  }

  function openProject(p) {
    lastFocus = document.activeElement;
    modalBody.replaceChildren(
      el("button", { class: "modal-close", type: "button", "aria-label": "Close case study", onclick: () => modal.close() }, "×"),
      el("header", { class: "modal-head" },
        el("div", { class: "chip-row" }, el("span", { class: "chip", text: p.category }), el("span", { class: "status", text: p.status })),
        el("h3", { id: "modal-title", text: p.name }),
        el("p", { class: "muted", text: p.subtitle }),
        el("div", { class: "btn-row" }, linkBtns(p))),
      el("div", { class: "case" },
        el("section", {}, el("h4", { text: "Business problem" }), el("p", { text: p.problem })),
        el("section", {}, el("h4", { text: "Proposed solution" }), el("p", { text: p.solution })),
        el("section", {}, el("h4", { text: "System architecture" }), diagram(p.architecture)),
        p.sections.map((s) => el("section", {}, el("h4", { text: s.title }), el("ul", { class: "checks" }, s.points.map((x) => el("li", { text: x }))))),
        el("section", {}, el("h4", { text: "Technology stack" }), tags(p.stack)),
        el("section", {}, el("h4", { text: "Screenshots" }), shots(p)),
        p.note ? el("p", { class: "note", text: p.note }) : null));
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    document.body.classList.add("no-scroll");
    history.replaceState(null, "", "#project-" + p.id);
  }
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => {
    document.body.classList.remove("no-scroll");
    history.replaceState(null, "", "#projects");
    if (lastFocus) lastFocus.focus();
  });

  $("#projects-list").append(...D.projects.map((p, i) =>
    el("article", { class: "project reveal" },
      el("div", { class: "project-visual" }, diagram(p.architecture)),
      el("div", { class: "project-info" },
        el("div", { class: "chip-row" }, el("span", { class: "chip", text: p.category }), el("span", { class: "status", text: p.status })),
        el("h3", { text: p.name }),
        el("p", { class: "muted", text: p.subtitle }),
        el("p", { class: "lead", text: p.summary }),
        el("ul", { class: "checks compact" }, p.sections.slice(0, 3).map((s) => el("li", { text: s.title }))),
        tags(p.stack.slice(0, 6)),
        el("div", { class: "btn-row" },
          el("button", { type: "button", class: "btn btn-primary btn-sm", onclick: () => openProject(p) }, "Read case study ", el("span", { "aria-hidden": "true", text: "→" })),
          linkBtns(p))))));

  if (location.hash.startsWith("#project-")) {
    const p = D.projects.find((x) => "#project-" + x.id === location.hash);
    if (p) openProject(p);
  }

  /* ---------- Certifications ---------- */
  $("#cert-grid").append(...D.certifications.map((c) => {
    const earned = c.status === "earned";
    const thumb = c.image
      ? el("img", { src: c.image, alt: `${c.title} certificate`, loading: "lazy" })
      : el("div", { class: "cert-placeholder", "aria-hidden": "true" }, el("span", { text: c.issuer }));
    return el("article", { class: "card cert reveal" },
      el("div", { class: "cert-thumb" }, thumb),
      el("div", { class: "cert-body" },
        el("span", { class: "status " + (earned ? "" : "pending"), text: earned ? "Earned" : "In progress" }),
        el("h3", { text: c.title }),
        el("p", { class: "muted", text: c.issuer + (c.year ? " · " + c.year : "") }),
        c.verify ? el("a", { href: c.verify, class: "link", target: "_blank", rel: "noopener noreferrer" }, "Verify credential ", ico(ICONS.external)) : null));
  }));

  /* ---------- Contact ---------- */
  const info = $("#contact-info");
  info.append(
    el("h3", { text: "Contact details" }),
    el("ul", { class: "info-list" },
      C.email ? el("li", {}, ico(ICONS.mail), el("a", { href: "mailto:" + C.email, text: C.email })) : null,
      el("li", {}, ico(ICONS.pin), el("span", { text: D.location })),
      C.github ? el("li", {}, ico(ICONS.github), el("a", { href: C.github, target: "_blank", rel: "noopener noreferrer", text: C.github.replace(/^https?:\/\//, "") })) : null,
      C.linkedin ? el("li", {}, ico(ICONS.linkedin), el("a", { href: C.linkedin, target: "_blank", rel: "noopener noreferrer", text: C.linkedin.replace(/^https?:\/\//, "") })) : null),
    el("p", { class: "muted", text: "Open to conversations about AI/ML and full-stack development opportunities, collaborations and projects." }));

  const form = $("#contact-form"), status = $("#form-status"), submit = $("#cf-submit");
  const rules = {
    name: (v) => (v.trim().length < 2 ? "Please enter your name (at least 2 characters)." : ""),
    email: (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : ""),
    subject: (v) => (v.trim().length < 3 ? "Please add a short subject." : ""),
    message: (v) => (v.trim().length < 10 ? "Message should be at least 10 characters." : "")
  };
  function check(name) {
    const input = form.elements[name], msg = rules[name](input.value);
    $("#err-" + name).textContent = msg;
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    input.setAttribute("aria-describedby", "err-" + name);
    return !msg;
  }
  Object.keys(rules).forEach((n) => {
    form.elements[n].addEventListener("blur", () => check(n));
    form.elements[n].addEventListener("input", () => { if (form.elements[n].getAttribute("aria-invalid") === "true") check(n); });
  });
  form.elements.message.addEventListener("input", (e) => { $("#cf-count").textContent = `${e.target.value.length} / 1000`; });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) { status.textContent = "Please fix the highlighted fields."; status.classList.add("bad"); form.querySelector('[aria-invalid="true"]').focus(); return; }
    if (form.elements.website.value) return; // honeypot
    const data = Object.fromEntries(new FormData(form).entries()); delete data.website;

    if (C.formEndpoint) {
      submit.disabled = true; status.textContent = "Sending…";
      try {
        const r = await fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        form.reset(); $("#cf-count").textContent = "0 / 1000";
        status.textContent = "Thank you — your message has been sent."; status.classList.add("good");
      } catch (err) {
        status.textContent = "Something went wrong. Please try again or email me directly."; status.classList.add("bad");
      } finally { submit.disabled = false; }
    } else if (C.email) {
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      location.href = `mailto:${C.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = "Opening your email app with the message ready to send."; status.classList.add("good");
    } else {
      status.textContent = "Form validated. Add your email or a form endpoint in js/data.js to enable sending."; status.classList.add("bad");
    }
  });

  /* ---------- Navigation: active section, progress, mobile menu ---------- */
  const header = $("#site-header"), menu = $("#nav-menu"), toggle = $("#menu-toggle");
  const navLinks = $$(".nav-link");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  navLinks.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const sections = navLinks.map((a) => $(a.getAttribute("href")));
  function onScroll() {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    $("#scroll-progress").style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    header.classList.toggle("scrolled", y > 10);
    let current = null;
    const line = y + window.innerHeight * 0.35;
    sections.forEach((s) => { if (s && s.offsetTop <= line) current = s.id; });
    if (max - y < 4) current = sections[sections.length - 1].id;
    navLinks.forEach((a) => {
      const on = a.getAttribute("href") === "#" + current;
      a.classList.toggle("active", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }
  let ticking = false;
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(() => { onScroll(); ticking = false; }); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    root.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
    revealEls.forEach((n) => io.observe(n));
  }
})();

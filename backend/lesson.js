// Shared by every lesson: language, theme, sidebars, chapter nav, read state.
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const both = (hi, en) => `<span class="hi">${hi}</span><span class="en">${en}</span>`;
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

const params = new URLSearchParams(location.search);
const isEmbed = params.get("embed") === "1" || (() => { try { return window.self !== window.top; } catch { return true; } })();
if (isEmbed) root.dataset.embed = "1";

function setLang(l) {
  root.dataset.lang = l; store.set("lesson_lang", l);
  $$("[data-set]").forEach(b => b.classList.toggle("on", b.dataset.set === l));
}
$$("[data-set]").forEach(b => b.onclick = () => setLang(b.dataset.set));
const initLang = params.get("lang") || store.get("lesson_lang");
setLang(initLang === "en" ? "en" : "hi");

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
root.dataset.theme = params.get("theme") || store.get("lesson_theme") || "light";
const theme = document.createElement("button");
const paintTheme = () => theme.textContent = root.dataset.theme === "dark" ? "Light" : "Dark";
const flipTheme = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("lesson_theme", root.dataset.theme); paintTheme(); };
theme.onclick = e => {
  if (!document.startViewTransition || reduceMotion) return flipTheme();
  const r = theme.getBoundingClientRect();
  const x = e.clientX || r.left + r.width / 2;
  const y = e.clientY || r.top + r.height / 2;
  const endR = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const vt = document.startViewTransition(flipTheme);
  vt.ready.then(() => root.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endR}px at ${x}px ${y}px)`] },
    { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
  )).catch(() => {});
};
paintTheme();
($(".top div") || $(".top")).appendChild(theme);

if (isEmbed) {
  const postHeight = () => {
    try {
      const mainBottom = $("main")?.getBoundingClientRect().bottom || 0;
      const bodyHeight = document.body.getBoundingClientRect().height || 0;
      const h = Math.max(400, Math.ceil(Math.max(bodyHeight, mainBottom)));
      parent.postMessage({ type: "lessonHeight", height: h }, "*");
    } catch {}
  };
  window.addEventListener("message", e => {
    if (e.data?.type === "setLang" && (e.data.lang === "hi" || e.data.lang === "en")) { setLang(e.data.lang); setTimeout(postHeight, 30); }
    if (e.data?.type === "setTheme" && (e.data.theme === "dark" || e.data.theme === "light")) { root.dataset.theme = e.data.theme; store.set("lesson_theme", e.data.theme); paintTheme(); }
  });
  document.addEventListener("click", e => {
    const link = e.target.closest('a[href^="#"]');
    if (link) {
      const id = link.getAttribute("href").slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        e.preventDefault();
        try { parent.postMessage({ type: "scrollToOffset", y: target.getBoundingClientRect().top }, "*"); } catch {}
      }
    }
    setTimeout(postHeight, 40);
  });
  if (window.ResizeObserver) new ResizeObserver(postHeight).observe(document.body);
  window.addEventListener("load", () => setTimeout(postHeight, 80));
  document.addEventListener("toggle", () => setTimeout(postHeight, 40), true);
}

// Scenario player: <div class="sim" data-sim> <div class="frame" data-title="Problem">…</div> … </div>
$$("[data-sim]").forEach(sim => {
  const frames = [...sim.querySelectorAll(":scope > .frame")];
  const nav = document.createElement("div"); nav.className = "sim-nav";
  const dots = frames.map((f, k) => { const b = document.createElement("button"); b.textContent = `${k + 1}. ${f.dataset.title}`; b.onclick = () => show(k); nav.appendChild(b); return b; });
  const foot = document.createElement("div"); foot.className = "sim-foot";
  foot.innerHTML = `<button>${both("Peeche", "Back")}</button><button class="on">${both("Aage", "Next")}</button>`;
  const [back, next] = foot.querySelectorAll("button");
  let i = 0;
  function show(k) { i = k; frames.forEach((f, n) => f.hidden = n !== i); dots.forEach((d, n) => d.setAttribute("aria-pressed", n === i)); back.disabled = i === 0; next.disabled = i === frames.length - 1; }
  back.onclick = () => show(i - 1); next.onclick = () => show(i + 1);
  sim.tabIndex = 0;
  sim.addEventListener("keydown", e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft" && i > 0) { e.preventDefault(); show(i - 1); }
    if (e.key === "ArrowRight" && i < frames.length - 1) { e.preventDefault(); show(i + 1); }
  });
  sim.prepend(nav); sim.append(foot); show(0);
});

function pick(attr, fn) {
  const bs = $$(`[${attr}]`);
  if (!bs.length) return;
  bs.forEach(b => b.onclick = () => { bs.forEach(x => x.classList.toggle("on", x === b)); fn(b.getAttribute(attr)); });
  bs[0].click();
}

if ($("#toc")) $("#toc").innerHTML = `<p class="side-title">${both("Is page pe", "On this page")}</p>` + $$("main > h2").map(h => `<a href="#${h.id}">${h.innerHTML}</a>`).join("");
if ($("#bar")) addEventListener("scroll", () => $("#bar").style.width = 100 * scrollY / (root.scrollHeight - innerHeight) + "%", { passive: true });

const slug = document.body.dataset.slug;
if (slug && window.CHAPTERS) {
  const i = CHAPTERS.findIndex(c => c.slug === slug);
  const side = document.createElement("nav");
  side.className = "course";
  side.setAttribute("aria-label", "Chapters");
  side.innerHTML = `<p class="side-title">Backend from First Principles</p>` + CHAPTERS.map(c => LESSONS[c.slug]
    ? `<a href="${LESSONS[c.slug]}" ${c.slug === slug ? 'aria-current="page"' : ""}><i>${c.n}</i>${c.title}</a>`
    : `<span class="soon"><i>${c.n}</i>${c.title}</span>`).join("");
  $(".wrap").prepend(side);

  const copy = $("main").cloneNode(true);
  copy.querySelectorAll(root.dataset.lang === "hi" ? ".en, script, pre" : ".hi, script, pre").forEach(e => e.remove());
  const words = copy.textContent.trim().split(/\s+/).length;
  const meta = document.createElement("div");
  meta.className = "meta";
  meta.innerHTML = `Chapter ${CHAPTERS[i].n}, about ${Math.max(2, Math.round(words / 150))} minutes. ${both("Sriniously ke lecture series par based notes.", "Notes based on Sriniously's lecture series.")}`;
  $("h1").after(meta);
  const s = window.SUMMARIES?.[slug];
  if (s) meta.insertAdjacentHTML("afterend", `<section class="summary"><h2>${both("Short mein", "In short")}</h2><ul>${s.map(p => `<li>${both(...p)}</li>`).join("")}</ul></section>`);

  const KEY = "dsa_master_sheet_v2";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
  const link = (c, label) => c && LESSONS[c.slug] ? `<a href="${LESSONS[c.slug]}">${label}: ${c.title}</a>` : "<span></span>";
  const f = document.createElement("footer");
  f.innerHTML = `<button id="read"></button><div class="pager">${link(CHAPTERS[i - 1], "Previous")}${link(CHAPTERS[i + 1], "Next")}</div>`;
  $("main").appendChild(f);
  const paint = () => { const on = !!load()?.done?.[slug]; $("#read").classList.toggle("on", on); $("#read").textContent = on ? "Marked as read" : "Mark as read"; };
  $("#read").onclick = () => {
    const s = load() || { done: {}, rev: {}, activity: {}, lcUser: "", lcStats: null, theme: "dark" };
    s.done ||= {}; s.activity ||= {};
    const d = new Date(), day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    if (s.done[slug]) { delete s.done[slug]; if (s.activity[day] > 0) s.activity[day]--; }
    else { s.done[slug] = true; s.activity[day] = (s.activity[day] || 0) + 1; }
    store.set(KEY, JSON.stringify(s));
    paint();
  };
  paint();
}

if ($("#course")) $("#course").innerHTML = CHAPTERS.map(c => LESSONS[c.slug]
  ? `<a class="card" href="${LESSONS[c.slug]}"><b>${c.n}</b>${c.title}</a>`
  : `<div class="card off"><b>${c.n}</b>${c.title}<small>Not written yet</small></div>`).join("");

// SVG diagram draw-in + lightweight rAF packet flow
if (!reduceMotion) {
  const svgs = $$("figure svg");
  const activeFlows = new Set();
  let rafId = 0;

  const initFlow = svg => {
    const tagged = [...svg.querySelectorAll("path.ln.flow")];
    const paths = tagged.length ? tagged : [...svg.querySelectorAll("path.ln:not(.dim)")];
    const segs = paths.map(p => ({ p, len: p.getTotalLength ? p.getTotalLength() : 0, bad: p.classList.contains("bad") })).filter(s => s.len > 4);
    if (!segs.length) return null;
    const ns = "http://www.w3.org/2000/svg";
    const pt0 = segs[0].p.getPointAtLength(0);
    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("r", "3.4");
    dot.setAttribute("cx", pt0.x.toFixed(1));
    dot.setAttribute("cy", pt0.y.toFixed(1));
    dot.setAttribute("class", "flow-pkt" + (segs[0].bad ? " bad" : ""));
    const ring = document.createElementNS(ns, "circle");
    ring.setAttribute("r", "4");
    ring.setAttribute("cx", pt0.x.toFixed(1));
    ring.setAttribute("cy", pt0.y.toFixed(1));
    ring.setAttribute("class", "fx-ring");
    svg.append(ring, dot);
    return { svg, segs, dot, ring, idx: 0, start: 0 };
  };

  const pulseRing = (f, seg) => {
    const end = seg.p.getPointAtLength(seg.len);
    f.ring.setAttribute("cx", end.x.toFixed(1));
    f.ring.setAttribute("cy", end.y.toFixed(1));
    f.ring.classList.toggle("bad", seg.bad);
    f.ring.classList.remove("pop");
    void f.ring.getBoundingClientRect();
    f.ring.classList.add("pop");
  };

  const tick = now => {
    for (const f of activeFlows) {
      if (!f.start) f.start = now;
      const seg = f.segs[f.idx];
      const dur = Math.max(620, Math.min(1300, seg.len * 3.2));
      const t = (now - f.start) / dur;
      if (t >= 1) {
        pulseRing(f, seg);
        f.idx = (f.idx + 1) % f.segs.length;
        f.start = now;
        const nextSeg = f.segs[f.idx];
        const pt0 = nextSeg.p.getPointAtLength(0);
        f.dot.setAttribute("cx", pt0.x.toFixed(1));
        f.dot.setAttribute("cy", pt0.y.toFixed(1));
        f.dot.classList.toggle("bad", nextSeg.bad);
      } else {
        const pt = seg.p.getPointAtLength(t * seg.len);
        f.dot.setAttribute("cx", pt.x.toFixed(1));
        f.dot.setAttribute("cy", pt.y.toFixed(1));
        f.dot.classList.toggle("bad", seg.bad);
      }
    }
    rafId = activeFlows.size ? requestAnimationFrame(tick) : 0;
  };

  const prepDraw = svg => {
    const lines = [...svg.querySelectorAll("path.ln")];
    const items = [];
    for (const p of lines) {
      const len = p.getTotalLength ? p.getTotalLength() : 0;
      if (len > 0) {
        p.style.strokeDasharray = len;
        p.style.strokeDashoffset = len;
        items.push(p);
      }
    }
    return () => {
      items.forEach((p, idx) => {
        const delay = Math.min(idx * 65, 420);
        p.style.transition = `stroke-dashoffset 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
        p.style.strokeDashoffset = "0";
        setTimeout(() => { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; p.style.transition = ""; }, 650 + delay);
      });
    };
  };

  const flows = new Map();
  const draws = new Map();
  svgs.forEach(svg => {
    draws.set(svg, prepDraw(svg));
    const f = initFlow(svg);
    if (f) flows.set(svg, f);
  });

  const setSvgVisible = (svg, visible) => {
    svg.classList.toggle("flow-on", visible);
    if (visible) {
      const runDraw = draws.get(svg);
      if (runDraw) { runDraw(); draws.delete(svg); }
      const f = flows.get(svg);
      if (f && !activeFlows.has(f)) { f.start = 0; activeFlows.add(f); if (!rafId) rafId = requestAnimationFrame(tick); }
    } else {
      const f = flows.get(svg);
      if (f) activeFlows.delete(f);
    }
  };

  if (isEmbed) {
    const updateFromParentViewport = (frameTop, vh) => {
      svgs.forEach(svg => {
        const r = svg.getBoundingClientRect();
        setSvgVisible(svg, r.width > 0 && r.height > 0 && frameTop + r.bottom > 48 && frameTop + r.top < vh - 24);
      });
    };
    let gotParentVp = false;
    window.addEventListener("message", e => {
      if (e.data?.type === "viewport" && typeof e.data.top === "number" && typeof e.data.vh === "number") {
        gotParentVp = true;
        updateFromParentViewport(e.data.top, e.data.vh);
      }
    });
    // Fallback if embedded outside index.html (no viewport messages)
    setTimeout(() => {
      if (!gotParentVp) {
        try {
          const fr = window.frameElement?.getBoundingClientRect();
          if (fr) return updateFromParentViewport(fr.top, window.parent.innerHeight);
        } catch {}
        svgs.forEach(svg => setSvgVisible(svg, true));
      }
    }, 350);
  } else if (window.IntersectionObserver) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) setSvgVisible(e.target, e.isIntersecting);
    }, { threshold: 0.15 });
    svgs.forEach(svg => io.observe(svg));
  } else {
    requestAnimationFrame(() => { svgs.forEach(svg => setSvgVisible(svg, true)); });
  }
}

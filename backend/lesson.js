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

root.dataset.theme = params.get("theme") || store.get("lesson_theme") || "light";
const theme = document.createElement("button");
const paintTheme = () => theme.textContent = root.dataset.theme === "dark" ? "Light" : "Dark";
theme.onclick = () => { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; store.set("lesson_theme", root.dataset.theme); paintTheme(); };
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

# First Principles

A calm, local-first study workspace for **DSA**, **System Design**, and **Backend Engineering** — built to replace scattered tabs, dry definitions, and forgotten notes.

**Live:** [sarangrao20.github.io/first-principles](https://sarangrao20.github.io/first-principles/)

---

## Why I Built This

Interview prep usually turns into 20 open tabs: a DSA sheet in one window, Python templates in another, backend articles you read once and forget, and zero place to keep your own mental models.

I built **First Principles** for my own prep so everything lives in one fast, distraction-free workspace with zero login required.

---

## What's Inside

### 1. DSA Tracker
- **Curated Sheets:** Hybrid 181, NeetCode 150, Striver A2Z, and a **By Algorithm** view.
- **Inline Pattern Intuition & Python Templates:** Collapsible intuition cards (*When to spot*, *Core intuition*, *Time/Space* complexity, and copyable Python templates) inside each section.
- **Per-Problem Approach Notes:** Save your own approach, edge cases, and complexity notes on any problem.
- **Progress & Streak Tracking:** Monthly activity calendar, difficulty counters, revision bookmarks, and optional LeetCode stats lookup.

### 2. 31 Interactive Backend Engineering Chapters (`backend/`)
- Covers backend fundamentals from first principles: HTTP internals, CORS, caching, Postgres internals, queues, scaling, consensus, observability, security, and more.
- **Interactive Labs & Simulators:** Poke status codes, CORS preflight flows, ETag caching, and protocol mechanics directly in the browser.
- **Animated Architecture Diagrams:** Clean SVG diagrams with live request/packet flow animations.
- **Bilingual Toggle:** Switch any chapter between **Hinglish** and **English** in one click.

### 3. System Design Roadmap
- Structured sections for **SOLID & Design Patterns**, **LLD Machine Coding**, **HLD Building Blocks**, and **Top 10 HLD Systems**, complete with per-topic approach notes.

### 4. Local-First Storage & Sync
- Works completely statically on GitHub Pages with no backend or signup.
- Progress and notes auto-save to browser `localStorage`, with **Export/Import JSON** and optional **GitHub Gist Cloud Sync** across devices.
- Warm paper **Light mode** and ink-deep **Dark mode**.

---

## Run Locally

```bash
git clone https://github.com/SarangRao20/first-principles.git
cd first-principles
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

If you edit SVG diagram definitions in `backend/tools/diag/`, regenerate the embedded diagrams with:

```bash
cd backend
python3 tools/diagrams.py
```

---

## Credits

Huge credit to the resources that shaped the curriculum and problem sets:
- **Sriniously** — for the Backend Engineering from First Principles curriculum
- **takeUforward (Striver)** — for the Striver A2Z DSA sheet
- **NeetCode** — for NeetCode 150

---

## Connect

Built by **Sarang Rao** — [X (@SarangRao20)](https://x.com/SarangRao20) · [GitHub (@SarangRao20)](https://github.com/SarangRao20)

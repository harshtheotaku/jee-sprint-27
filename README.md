# JEE Sprint '27 — Jan Session Revision Studio

**Live App:** **[https://harshtheotaku.github.io/jee-sprint-27/](https://harshtheotaku.github.io/jee-sprint-27/)**

A fast, zero-backend, Apple Monochrome & Titanium static web app for **JEE Main 2027 (January Session)** revision — covering all **63 rationalized chapters** across Physics, Chemistry, and Mathematics in **English & हिन्दी (`EN | हिन्दी`)**, built for laptops, iPads, Android tablets, and phones (PWA-ready).

---

## Core Features

### 1. One-Shot Short Notes (All 63 Chapters · EN + हिन्दी)
- One-shot chapter notes covering every rationalized JEE Main chapter with concepts, formulas, star tricks, and PYQ focus.
- **Direct Chapter Video Lectures:** Every chapter links directly to its full PW JEE Wallah One-Shot YouTube lecture (`youtube.com/watch?v=...`).
- **At-a-Glance Comparison Tables** for 13 high-ROI chapters (e.g., Kinetics 0th/1st/2nd order, Coordination $d^8$/$d^6$ spins, GOC aqueous amine basicity `213`/`231`, $\text{S}_\text{N}1$ vs $\text{S}_\text{N}2$, Aldol/Cannizzaro/Haloform, Rolling Race, Capacitor Battery Connected vs Disconnected, Conics, Definite Integration).
- **40+ Inline Vector Graphs & Diagrams** mapped across core and extended chapters.
- **Sticky Jump-To Table of Contents** (`Topics`, `Comparison Table`, `Formulas`, `Diagrams`, `Tricks`, `Self-Check`).
- **Interactive Subtopic Checklists** with live chapter progress bars & **Revised / Not Revised** status filtering.
- **In-Reader Active Recall Tools:** Font size controls (`A− / A / A+`), **Blur Formulas** mode, 1-click formula copy, direct PW JEE Wallah search links, and an **Inline 3-Card Self-Check** at the end of every chapter.

### 2. High-Yield Formula Sheets (All 63 Chapters + 6 Master Cheat Packs)
- **69 Formula Sheets · 646 Key Formulas** in **All 63 Chapters** mode, plus a **High-ROI Packs (26)** toggle (20 core sheets + 6 Master Cheat Packs: *Organic Reagents Master*, *Inorganic & NCERT Exceptions*, *Mechanics Core*, *Fluids, SHM & Waves*, *Coordinate & Trig*, *Probability, Stats & P&C*).
- **Quick Chapter Jump Pill Bar**, **Compact View**, and **Collapse / Expand** per sheet or all at once.
- **Recall Blur Mode** (tap any formula to reveal), **★ Bookmarking**, **Print View**, **Copy Formula**, **+ Card** (save any formula straight to Flashcards), and custom formula creation.

### 3. Chapter-Wise Flashcards (2,268+ Cards · SM-2 Spaced Repetition)
- **36 exam-grade cards × all 63 chapters** (792 Physics · 720 Chemistry · 756 Mathematics) plus Hindi flashcards & **64 inline SVG graph/diagram cards**.
- **3 One-Click Smart Study Drills:**
  - **⚡ Daily 25-Card Sprint** — balanced Tier-1 due mix across Physics, Chemistry & Maths.
  - **Chemistry Rescue Drill** — all due Physical, Inorganic & Organic cards.
  - **★ Weak & Starred Cards** — focus directly on hard & starred cards.
- **Deck & Player Controls:** Syllabus / Most Due / Weakest First / Tier 1 sorting, **Due Queue vs Cram All**, **Undo (`Z`)**, **Star (`S`)** + `★ Starred` filter tab, **Maturity Badges** (`New` / `Learning` / `Mastered`), live **Session Count & Streak**, **Read Notes** jump button, keyboard shortcuts (`Space`, `1`–`4`, `Z`, `S`, `←`/`→`), and **touch-swipe support**.

### 4. Chapterwise PYQ Quiz (6,500+ JEE Main Questions)
- 100+ verified JEE Main PYQs per chapter across all 63 chapters, filterable by year (`2026 → 2025 → 2024 → 2022`), unsolved, or wrong attempts.
- **Timed Chapter CBT** launcher directly from any chapter card with instant solutions and accuracy tracking.

### 5. NTA Mock Tests, PYPs & Automatic Post-Mock Analyzer
- **3 Built-In Playable NTA CBT Mock Tests** with `+4 / -1` MCQ & Numerical marking, NTA question palette, countdown timer, and per-question time tracking.
- **Automatic Post-Mock Analysis:** Raw & scaled `/300` score, estimated percentile, subject split, accuracy %, weak chapters table (with 1-click drill to that chapter's flashcards), Time-Trap detector (`>2 min` misses), KaTeX solutions, and **1-click Import Wrong Qs → Mistake Notebook & Flashcards**.
- **External NTA OMR Companion Analyzer** + direct links to official NTA portals (`nta.ac.in/Quiz`, `nta.ac.in/Downloads`, `jeemain.nta.nic.in`, NCERT e-Textbooks).

### 6. Studio Navigation, Dashboard & Productivity
- **Global Quick Jump (`⌘K` / `Ctrl+K`):** Search any of the 63 chapters or Master Packs and jump straight to **Notes**, **Formulas**, **Cards**, or **PYQs**.
- **Readiness Dashboard & Syllabus Weightage Tracker:** Weighted readiness ring, subject progress bars, auto-prioritized ROI next actions, and mock score progression chart.
- **Built-in Focus / Mock Timer** (`25m` Focus Sprint, `50m` Deep Block, `3h` NTA Mock).
- **Light & OLED Dark Themes**, **Automatic Local & Cross-Tab Persistence**, and **Real-Time Cloud Auto-Sync (Supabase)** across your laptop, phone, and tablet (with smart offline conflict merge).

---

## Run Locally

Pure static HTML, CSS, and ES Modules — no build step or backend required:

```bash
git clone https://github.com/harshtheotaku/jee-sprint-27.git
cd jee-sprint-27
python3 -m http.server 8000
```

Then open `http://localhost:8000` (or `http://<your-local-ip>:8000` on a phone/tablet on the same Wi-Fi, and tap **Share → Add to Home Screen** to install as a PWA).

# JEE Sprint '27 — Jan Session Revision Hub

A tablet-ready, zero-backend static website for **JEE Main 2027 (January Session)** revision — built to share with friends across laptops, iPads, and Android tablets.

## What's Included
- **2,268 Chapter-Wise Flashcards (36 cards × all 63 rationalized chapters)**:
  - **Physics**: 792 cards (22 chapters)
  - **Chemistry**: 720 cards (20 chapters — Physical, Inorganic & Organic)
  - **Mathematics**: 756 cards (21 chapters)
  - Covers formulas, equations, NCERT exceptions, named reactions, shortcuts, JEE traps, and **64 inline SVG diagram & graph cards** (from a 40-figure vector library).
  - SM-2 spaced repetition, **Due Queue vs Cram All**, tag filters (`Formulas`, `Graphs/Diagrams`, `Traps`, `Shortcuts`), keyboard shortcuts (`Space`, `1`–`4`, `←`/`→`), and **tablet touch-swipe support**.
- **NTA Mock Tests, PYPs & Automatic Post-Mock Analyzer**:
  - Direct links to **Official NTA Mock Portal (`nta.ac.in/Quiz`)**, **NTA Previous Papers (`nta.ac.in/Downloads`)**, **JEE Main Portal (`jeemain.nta.nic.in`)**, and **NCERT e-Textbooks**.
  - **3 Built-In Playable NTA CBT Mock Tests** (105 verified questions, `+4 / -1` MCQ & Numerical marking, NTA question palette, countdown timer, per-question time tracking).
  - **Automatic Post-Mock Analysis** immediately on submit: Raw & Scaled `/300` score, estimated Jan percentile, Subject split, Accuracy %, Negative-Mark leak, Weak Chapters table (with 1-click drill to that chapter's 36 cards), Time-Trap detector (`>2 min` misses), full KaTeX solutions, and **1-click Import Wrong Qs → Mistake Notebook & Flashcards**.
  - **External NTA OMR Companion Auto-Analyzer** for scoring & analyzing external NTA portal / PDF shift papers.
- **High-Yield Formula Sheets** (108 formula blocks + Recall Blur Mode + Print View) & **Syllabus Weightage Tracker** (63 chapters).
- **Tablet & PWA Ready**: Responsive portrait/landscape tablet layout, bottom navigation bar, large touch targets, and `manifest.json` for **Add to Home Screen**.

## Run & Share with Your Friend (Tablet)
### Option 1: Free Permanent Public Link (Works Anywhere)
Because the entire app is pure static HTML/CSS/JS (no backend needed), you can publish this folder in seconds:
- **Netlify Drop (10 seconds, no CLI needed)**: Go to https://app.netlify.com/drop and drag-and-drop this project folder — you immediately get a live `https://...netlify.app` link to send to your friend!
- **Vercel / GitHub Pages**: Push this folder to GitHub or deploy directly with Vercel for a permanent `https://...vercel.app` link.

### Option 2: Instant Local / Same Wi-Fi Sharing
```bash
python3 -m http.server 8000
```
- On this Mac: `http://localhost:8000`
- On a tablet on the same Wi-Fi: `http://<your-mac-ip>:8000`
- On iPad/Android tablet, tap **Share → Add to Home Screen** to use it like a native app!

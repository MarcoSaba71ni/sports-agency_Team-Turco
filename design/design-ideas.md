# Design Ideas

## Page Load / Intro

### 1. Branded Loading Screen
- Display the **Team Turco icon** centered on screen at page load
- Below (or around) the icon: a **spinning progress bar** (circular or linear) animating as the page assets load
- A **loading percentage number** increments in real-time alongside the bar (e.g. `0%` → `100%`)
- Once complete, the loading screen fades out / transitions into the hero section
- Keep the background consistent with the site's color palette (dark tone preferred)
- The icon could subtly pulse or scale up while waiting, adding life without distraction

## Scroll Behaviour

### 2. Branded Following Scroll
- Three full-width sections stacked vertically: **Goals (A)**, **Values (B)**, **Mission (C)**
- The **Team Turco logo** is fixed/sticky and drifts across the screen as the user scrolls — tracking scroll progress both **vertically and horizontally**
- Each section anchors the logo to a different horizontal position, so it glides between them as the viewport moves:

```
┌─────────────────────────────┐
│ A              [logo]        │  ← logo sits right of A heading
│                              │
│         [logo]    B          │  ← logo drifts toward center/left as B enters
│                              │
│ C            [logo]          │  ← logo settles near C heading
└─────────────────────────────┘
```

- Between sections the logo interpolates smoothly — no snapping, pure scroll-driven motion
- Logo opacity or scale can shift subtly per section to reinforce the transition
- Works as a **scroll-progress indicator** disguised as branding

## Hero Section

### 3. Hero Section Repositioning + Stats Integration
- Merge the current standalone **Stats Section** into the hero, making it a single full-screen statement
- Layout switches from vertical stacking to a **horizontal two-column split**:

```
┌─────────────────────────────────────────┐
│                                          │
│   [logo]       │  TEAM TURCO            │
│                │  slogan                │
│                │                        │
│                │  Athletes  Countries  Medals  │
│                │    00          00        00   │
│                                          │
└─────────────────────────────────────────┘
```

- **Left column:** Team Turco logo, large, vertically centred
- **Right column (stacked vertically):**
  1. Company name — `TEAM TURCO`
  2. Slogan line beneath it
  3. Stats row (Athletes / Countries / Medals) with incrementing counters
- Animations carry over from the current draft with these targeted modifications:
  - Logo entrance: slides in from the **left** instead of dropping from top
  - Title + slogan: staggered **fade-up** on the right side, sequenced after the logo lands
  - Stats counters: increment on hero enter (currently triggered on scroll-into-view of the separate section — this trigger moves to hero load)
  - The `scroll-indicator` stays at the bottom-centre, unchanged

## Header

### 4. Vertical Split Header (Three-Panel Layout)  - IMPLEMENTED!
- Replace the current single horizontal header with **three fixed panels**:

```
┌──────────────────────────────────────────┐
│ - TEAM TURCO                           - │  ← top bar: logo + name
├────┬─────────────────────────────────────┤
│ -  │                                   - │
│ h  │                                   - │
│ e  │                         transl    - │
│ a  │          (page content)  insta    - │
│ d  │                          gmail    - │
│ e  │                                   - │
│ r  │                                   - │
│ -  │                                   - │
└────┴─────────────────────────────────────┘
```

- **Top bar** (fixed, full-width): displays the **logo** + `TEAM TURCO` wordmark
- **Left sidebar** (fixed, vertical): navigation `<ul>` with links stacked vertically, running the full page height
- **Right sidebar** (fixed, vertical): utility icons stacked vertically — translation toggle, Instagram, contact email
- On **mobile / tablet** the three panels collapse into a standard top bar with a hamburger menu
- The left and right sidebars flank the main scroll area without overlapping page content (use `margin-left` / `margin-right` on the content wrapper to account for sidebar widths)


## Hero Section (Alternative)

### 5. Second Hero Section Proposition (Three-Panel Header Integration) - IMPLEMENTED
- This layout builds on idea 4's three-panel header and reimagines the hero as a **horizontal three-column composition** that sits inside the main content area, flanked by the left nav sidebar and right utility sidebar.
- The hero content area is split into **three zones side by side**:

  - **Left zone:** The `TEAM TURCO` wordmark displayed in large, stacked typographic treatment — `TEAM` on the first line, `TURCO` indented below, creating a stepped typographic block
  - **Centre zone:** The **Team Turco logo** — large, vertically centred, acting as the visual anchor of the entire hero
  - **Right zone (stacked vertically):**
    1. A short **slogan** line
    2. A second **slogan** line beneath it
    3. A row of **three stat counters** (`_` `_` `_` → Athletes, Countries, Medals) displayed as pill/box elements with incrementing numbers on load

- The top bar (from idea 4) remains visible above, showing the logo mark + `TEAM TURCO` wordmark at smaller scale
- The left nav sidebar and right utility sidebar (translation, Instagram, email) frame the hero on both sides — the hero content never overlaps them
- **Animations:**
  - `TEAM TURCO` wordmark: slides in from the left, letter-by-letter or word-by-word stagger
  - Logo: scales up from 0 at the centre, timed to land as the wordmark finishes
  - PART 1: Slogan lines: fade up sequentially after the logo settles
  - Stat counters: increment from `0` immediately after the slogans appear

  
┌──────────────────────────────────────────┐
│ - TEAM TURCO                           - │  ← top bar: logo + name
├────┬─────────────────────────────────────┤
│ -  │                                   - │
│ h  │                                   - │
│ e  │   TEAM                          t - │
│ a  │     TURCO     LOGO    slogan    i - │
│ d  │   _____                slogan   g - │
│ e  │  |     |              _   _   _   - │
│ r  │  |_____|             |_| |_| |_|  - │
│ -  │                                   - │
└────┴─────────────────────────────────────┘


### 6. Mobile header proposition:

The three-panel desktop layout (left nav sidebar + right utility sidebar, no top bar) collapses on mobile into a **single fixed top bar** that preserves the identity of both sidebars.

#### Top bar (fixed, full-width)

```
┌──────────────────────────────┐
│  ☰   [logo] TEAM TURCO  🌐 📷 │  ← ~56px tall, dark bg
└──────────────────────────────┘
```

- **Left:** Hamburger `☰` — represents the left nav sidebar
- **Centre:** Logo mark + `TEAM TURCO` wordmark (links to home)
- **Right:** Lang toggle `🌐` + Instagram `📷` — represents the right utility sidebar
- Email icon omitted from bar (moves into hamburger panel) to avoid crowding

---

#### Hamburger open → slide-in panel from the left

Mirrors the left sidebar's vertical nav. Covers ~80% of the screen width; the remaining strip is dimmed and tappable to close.

```
┌───────────────────┬──────┐
│  ✕  TEAM TURCO    │      │
│                   │      │
│   HOME            │  ░░  │
│   ABOUT           │  ░░  │
│   ATHLETES ›      │  ░░  │  ← › expands Athletes submenu inline
│   COACHES         │  ░░  │
│   CONTACT         │  ░░  │
│                   │      │
│   ─────────────   │      │
│   🌐  📷  ✉        │      │  ← utility icons at panel bottom
└───────────────────┴──────┘
```

- Panel slides in from the left (`transform: translateX(-100%)` → `0`)
- Close button `✕` top-left; dim overlay closes on tap
- Athletes entry has an inline expand (`›` rotates to `↓`) revealing sub-links below it — no nested panel
- Lang, Instagram, and Email grouped at the bottom of the panel, same icons as right sidebar

---

#### Behaviour notes

| Desktop | Mobile equivalent |
|---|---|
| Left sidebar (nav ul) | Hamburger → slide-in panel |
| Right sidebar (lang, IG, email) | Lang + IG in top bar; email in panel bottom |
| No top bar | Fixed top bar with logo |
| Scroll indicator at hero bottom | Unchanged — still centred in hero |

- The top bar should be **transparent over the hero**, switching to a solid dark bg when scrolling past it (same feel as the sidebars being transparent overlays on desktop)
- `pt-[56px]` on `<main>` compensates for the fixed bar height (equivalent of the sidebar offsets on desktop)


### 7. ABOUT US enhancing:

- Add an index right after the hero section to drag the user to specific sections: 
A horizontal row with the dragging to each link
- Add h2 Titles for each sections:
1. Who we are: "A sports agency that ..."
2. How Everything Started:
3. Our Principles: Missions, Values, Goals

# Product Requirements Document (PRD)
## "PyQuest" — An Educational Python Game for Teens (Ages 13–15)

**Version:** 1.0
**Prepared for:** Hand-off to an AI coding tool
**Document type:** Buildable spec, broken into step-by-step phases

---

## 1. Overview

### 1.1 Vision
PyQuest is a browser-based, single-player learning game that teaches Python to teenagers (13–15) through short, gamified quiz sessions. It should feel like a game first and a lesson second: bright, energetic, rewarding, and low-pressure. Kids pick a topic, answer questions one at a time, get instant playful feedback with sound, and end each round with a stats "report card" that tells them what to practice next.

### 1.2 Problem it solves
Most beginner Python resources read like textbooks. Teens disengage. PyQuest turns practice into a fast, replayable game loop with immediate rewards, so learning happens through repetition and curiosity instead of lectures.

### 1.3 What a player experiences (the loop)
1. Land on an exciting home screen that sparks curiosity and shows what they'll learn.
2. Enter their name and get welcomed personally.
3. Choose a **category** (Basic Python or Intermediate Python).
4. Choose a **game mode** (Multiple Choice or Type-the-Answer).
5. Choose **how many questions** (default 10, up to 50).
6. Play through questions one at a time, with animated, sound-backed feedback after each answer.
7. See an end-of-round results widget: score, time, and areas to improve.
8. Play again (with a fresh background) or leave (with a friendly goodbye).

---

## 2. Target Audience & Guiding Principles

### 2.1 Audience
- Ages **13–15**, beginner to early-intermediate Python learners.
- Likely playing on a laptop/Chromebook (school) or a phone/tablet (home). **Must be mobile-responsive.**

### 2.2 Design principles
- **Fun over formal.** Game language ("Nice! +10 XP", "Oops — try again next time!") not exam language.
- **Fast feedback.** Every answer gets an instant, animated, audible reaction.
- **Never punishing.** Wrong answers are a teaching moment, explained simply and encouragingly.
- **Curiosity-driven.** The landing page and transitions tease "what you'll unlock."
- **Age-appropriate visual energy.** Vibrant gradients, playful motion, game-y typography.

### 2.3 Safety & privacy (important — this is for minors)
- **Collect only a first name / nickname**, and store it **only in the browser (localStorage / session)**. No servers, no accounts, no sign-up, no email.
- **No third-party trackers, ads, or analytics that identify the child.** If any analytics are added later, they must be anonymous and aggregate only.
- Include a small, kid-readable line: "We don't save anything about you online — your name stays on this device."
- All content is educational and appropriate for the age group.

---

## 3. Success Criteria

- A player can complete a full round (name → category → mode → count → play → results) with **zero dead ends**.
- Feedback (correct/wrong + explanation + sound) appears in **under 300ms** after submitting.
- Works on a phone screen (≥360px wide) and a laptop, in current Chrome/Safari/Edge/Firefox.
- Each category+mode combination has a **distinct question bank** (no repeated content across sections).
- End-of-round widget correctly reports score, time taken, and a "focus area" suggestion.

---

## 4. Recommended Tech Stack

The coding tool may substitute equivalents, but this stack is the recommended default:

- **Framework:** React (with Vite) — good for screen/state management and animations.
- **Styling:** Tailwind CSS — fast to build vibrant, responsive layouts.
- **Animation:** Framer Motion (transitions, feedback pops, confetti).
- **Sound:** Howler.js (or the native Web Audio API) for sound effects.
- **State:** React state/Context (no backend needed). This is a **fully client-side app**.
- **Data storage:** `localStorage` for the player's name and optional best scores.
- **Question data:** Local JSON files bundled with the app (see Section 8). No database required for v1.
- **Hosting:** Any static host (Netlify, Vercel, GitHub Pages).

> Because there is no backend, the whole app can ship as static files. This keeps it safe, cheap, and simple.

---

## 5. Information Architecture & User Flow

```
[Landing Page]
      │  (Start)
      ▼
[Name Entry]  ──► welcomes player by name
      │
      ▼
[Category Select]  ──► Basic Python  |  Intermediate Python
      │
      ▼
[Mode Select]  ──► Multiple Choice  |  Type the Answer
      │
      ▼
[Question Count]  ──► default 10, slider/options up to 50
      │
      ▼
[Gameplay]  ──► one question at a time, per-question feedback (sound + explanation)
      │
      ▼
[Results Widget]  ──► score, time, focus area
      │
      ├──► [Play Again] ──► back to Category Select (new background)
      └──► [Exit] ──► friendly goodbye screen
```

There are **4 distinct question banks** = 2 categories × 2 modes:
1. Basic Python — Multiple Choice
2. Basic Python — Type the Answer
3. Intermediate Python — Multiple Choice
4. Intermediate Python — Type the Answer

---

## 6. Screen-by-Screen Requirements

### 6.1 Landing Page (Home)
**Goal:** spark curiosity and show what they'll learn.

Must include:
- A bold, game-y title/logo (e.g., "PyQuest") and an animated hero element (e.g., floating code snippets, a glowing "Start" button, subtle particle/gradient motion).
- A short, punchy tagline, e.g. *"Level up your Python — one quest at a time."*
- A **"What you'll unlock"** section presented as game-style badges/cards, e.g.:
  - "🐍 Master Python basics" (variables, print, data types)
  - "🔁 Command loops & logic"
  - "🧩 Crack functions & lists"
  - "⚡ Level up to intermediate tricks"
- A single primary call to action: **"Start Your Quest ▶"**.
- Optional: a looping preview animation or a rotating "Did you know?" Python fact to build curiosity.
- The safety/privacy micro-line (Section 2.3).

**Acceptance:** Clicking "Start" navigates to Name Entry. Page is responsive and animated.

---

### 6.2 Name Entry & Welcome
- A single text input: *"What should we call you, coder?"* (accepts a first name or nickname).
- Validate: 1–20 characters, letters/numbers/spaces only, trim whitespace. If empty, gently prompt.
- Store the name in `localStorage` and app state.
- On submit, show a personalized welcome animation, e.g. *"Welcome, Aisha! Ready to level up? 🚀"* before moving to Category Select.
- If a name already exists in `localStorage` on a return visit, greet them back: *"Welcome back, Aisha!"* with an option to change the name.

**Acceptance:** Name is captured, persisted, and used in the welcome message and throughout the app.

---

### 6.3 Category Select
- Two large, tappable cards:
  - **Basic Python** — subtitle: *"Variables, printing, data types, simple logic."* (Beginner badge)
  - **Intermediate Python** — subtitle: *"Loops, functions, lists, dictionaries, and more."* (Intermediate badge)
- Each card should have a distinct icon/illustration and hover/tap animation.
- Include a "← Back" affordance to the landing/name step.

**Acceptance:** Selecting a category stores it in state and advances to Mode Select.

---

### 6.4 Mode Select
- Two large cards:
  - **Multiple Choice** — *"Pick the right answer from options."*
  - **Type the Answer** — *"Type your answer yourself."*
- Show the chosen category as a small breadcrumb (e.g., "Basic Python ›").

**Acceptance:** Selecting a mode stores it in state and advances to Question Count.

---

### 6.5 Question Count Select
- Default value is **10**.
- Let the player choose any value from **5 up to 50** (a slider plus quick-pick chips like 10 / 20 / 30 / 50 works well; enforce the 50 max).
- If the selected question bank has **fewer** questions than requested, cap to what's available and inform the player (e.g., "This quest has 24 questions — playing all of them!").
- A clear **"Start Game ▶"** button.

**Acceptance:** The chosen number of questions is used to build the round. Never exceeds 50 or the bank size.

---

### 6.6 Gameplay Screen
**Layout (top → bottom):**
- **HUD bar:** player name, question progress (e.g., "Question 4 / 10"), a live **timer**, and a running **score/XP**.
- **Question card:** the question text; if it involves code, render it in a monospace, syntax-highlighted code block.
- **Answer area:**
  - *Multiple Choice mode:* 3–4 selectable option buttons (single-select).
  - *Type mode:* a text input with a **Submit** button; **Enter key** also submits.
- One question is shown **at a time**. The player cannot skip ahead, but a **"Skip"** option (counts as unanswered/wrong) is optional and nice-to-have.

**Answer checking rules:**
- *Multiple Choice:* exact match to the correct option index.
- *Type mode:* be forgiving — trim whitespace, case-insensitive by default, and allow a list of accepted answers per question (e.g., `["print", "print()"]`). Each question defines its own accepted answers so grading is fair.

**Per-answer feedback (see Section 7 for full detail):**
- Immediately after submit, lock the answer and show a **correct** or **wrong** reaction with sound + animation.
- If **wrong**, show a short, simple explanation of the correct answer.
- Show a **"Next ▶"** button (or auto-advance after a short delay) to move to the next question.

**Acceptance:** Questions advance one at a time; each answer is graded, scored, and gives immediate feedback with sound; timer runs throughout.

---

### 6.7 Results Widget (End of Round)
Shown after the last question. Presented as polished **widget cards** (not a plain list):
- **Score card:** correct vs. wrong (e.g., "8 Correct / 2 Wrong") plus an XP/points total and a fun rank (e.g., "Python Padawan", "Loop Legend").
- **Time card:** total time taken (mm:ss), and optionally average time per question.
- **Accuracy card:** percentage correct, with a progress ring/bar.
- **Focus-area card:** "Areas to improve." Derive this from which **topic tags** the player missed most (each question carries a topic tag — see Section 8). Example: *"Practice more: Loops 🔁 and String methods 🔤."* If they got everything right, celebrate instead: *"Flawless run! Try Intermediate next 😎."*
- Optional: confetti/celebration animation scaled to performance (bigger celebration for higher scores).

**Actions:**
- **Play Again** → returns to Category Select and **loads a new background** (Section 9).
- **Change topic / mode** → shortcut back to earlier steps.
- **Exit** → goodbye screen.

**Acceptance:** All four widget cards render with correct data; focus area reflects the player's actual missed tags.

---

### 6.8 Goodbye Screen
- Triggered when the player chooses to stop.
- Warm, personalized farewell using their name, e.g. *"See you soon, Aisha! Keep coding 👋🐍"*, plus their best/last score if available.
- A "Back to Home" button so they can restart anytime.

**Acceptance:** Goodbye uses the player's name and offers a way back.

---

## 7. Feedback & Sound System (Requirement #8)

This system is central to the "game feel." It applies on the gameplay screen after every answer.

### 7.1 Correct answer
- **Visual:** green flash / checkmark burst / small confetti, the chosen option glows, a "+10 XP" pops up and floats.
- **Sound:** a short, upbeat success chime.
- **Copy (varies to stay fresh):** "Nailed it! 🎯", "Boom! Correct 💥", "You're on fire 🔥".

### 7.2 Wrong answer
- **Visual:** gentle red shake / soft "X", the correct option is highlighted in green.
- **Sound:** a soft, non-harsh "wrong" tone (never punishing or scary).
- **Explanation (required):** a **one- to two-sentence, plain-language** explanation of the correct answer. Each question carries this explanation text in its data.
  - Example: Question "What does `len()` do?" → wrong → *"`len()` gives you the number of items in something — like how many letters are in a word. So `len('cat')` is 3."*
- **Copy:** encouraging, e.g. "Almost! Here's the trick 👇", "No worries — now you know! 💡".

### 7.3 Sound requirements
- Provide sounds for: **correct**, **wrong**, **button click**, **round start**, and **round complete (fanfare)**.
- A **mute/unmute toggle** must be available at all times (accessibility + classroom-friendly). Respect the toggle across screens; persist it in `localStorage`.
- Sounds must be short (<1.5s) and pre-loaded so playback is instant.
- Use royalty-free / self-generated sounds (no copyrighted audio).

**Acceptance:** Correct and wrong answers each trigger the right visual + sound; wrong answers always show a simple explanation; mute works everywhere.

---

## 8. Content / Question Bank Specification (Requirement #7 & #3–6)

### 8.1 Structure
Four separate JSON files (one per category+mode). Each aims for **enough questions to support up to 50** (target 40–50 each; can start smaller and grow). Questions should be **distinct across the four banks** so a player learns different things in each section.

### 8.2 Question object schema
```json
{
  "id": "basic-mc-001",
  "category": "basic",            // "basic" | "intermediate"
  "mode": "multiple_choice",      // "multiple_choice" | "type"
  "topic": "variables",           // used for the "focus area" widget
  "difficulty": 1,                 // 1 easy … 3 harder (optional)
  "question": "What is the correct way to print 'Hello' in Python?",
  "code": null,                    // optional code snippet to display

  // Multiple choice only:
  "options": ["echo('Hello')", "print('Hello')", "printf('Hello')", "console.log('Hello')"],
  "correctIndex": 1,

  // Type mode only:
  "acceptedAnswers": ["print('Hello')", "print(\"Hello\")"],

  "explanation": "In Python you use print() to show text on screen. So print('Hello') displays Hello."
}
```
(Each question uses the fields relevant to its mode.)

### 8.3 Suggested topic coverage
**Basic Python topics:** printing/output, variables, data types (int/str/float/bool), basic operators, `input()`, string basics, `if`/`else`, comparison operators, comments, simple type conversion.

**Intermediate Python topics:** `for`/`while` loops, `range()`, lists & indexing, list methods, dictionaries, functions & parameters, return values, string methods, `len()`/slicing, basic error types, boolean logic (`and`/`or`/`not`).

### 8.4 Selection & count rules
- When a round starts, **randomly select** the requested number of questions from the relevant bank (shuffle, then take N).
- Also shuffle the **order of multiple-choice options** per question so answers aren't in a fixed position.
- If requested N > bank size, use the whole bank and notify (Section 6.5).
- **Content quality bar:** all questions must be accurate Python (target Python 3.x), age-appropriate, and each must include a clear `explanation`.

**Acceptance:** Each bank exists as its own file; rounds pull N shuffled, non-repeating questions; each question has a working correct answer and an explanation.

---

## 9. Visual Design & Backgrounds (Requirement #9)

### 9.1 Overall style
- Energetic, teen-friendly: vibrant gradients, rounded cards, playful but readable typography (a fun display font for headings + a clean sans for body; monospace for code).
- Smooth transitions between screens (slide/fade).
- Fully responsive (mobile-first).

### 9.2 Rotating backgrounds
- Maintain a set of **at least 5–6 distinct background themes** (e.g., "Neon Grid", "Space Coder", "Sunset Gradient", "Cyber Green", "Retro Arcade", "Aurora").
- **Each new game (each new round / Play Again) picks a different background** than the previous one, cycling or randomizing without immediate repeats.
- Backgrounds must keep text readable (sufficient contrast); use overlays if needed.

### 9.3 Accessibility
- Color contrast meets WCAG AA for text.
- All interactive elements are keyboard-navigable; Enter submits type answers.
- Provide `alt` text / ARIA labels for icons and buttons.
- Never rely on color alone to signal correct/wrong (pair with icon + text).
- Respect `prefers-reduced-motion` (reduce heavy animation for users who need it).

**Acceptance:** A different background loads on each new round; UI stays readable and responsive across devices.

---

## 10. Data Model / App State

Global state (React Context or equivalent) should track:

```
playerName            // string, persisted in localStorage
soundOn               // boolean, persisted
selectedCategory      // "basic" | "intermediate"
selectedMode          // "multiple_choice" | "type"
questionCount         // number (5–50)
currentRound: {
  questions[]         // the N selected question objects
  currentIndex        // which question is showing
  answers[]           // { questionId, given, isCorrect, topic }
  startTime, endTime  // for timer
  score / xp          // running total
}
lastBackground        // to avoid repeating backgrounds
bestScore (optional)  // persisted for goodbye/return greeting
```

No backend or database is required for v1.

---

## 11. Build Phases (Step-by-Step for the Coding Tool)

Build in this order. Each phase should be independently runnable and testable before moving on.

### Phase 0 — Project Setup
- Scaffold React + Vite + Tailwind. Add Framer Motion and Howler.js.
- Set up routing/screen-switching (simple state-based screen router is fine).
- Create the global state/context described in Section 10.
- Add `localStorage` helpers for name and sound preference.
- **Done when:** app runs locally, shows a placeholder home screen, state can be read/written.

### Phase 1 — Landing Page + Name Entry + Welcome
- Build the animated landing page (Section 6.1) with "What you'll unlock" and a Start button.
- Build Name Entry with validation, persistence, and a personalized welcome (Section 6.2).
- Handle the "welcome back" case for returning players.
- **Done when:** a player can start, enter a name, and be greeted by it.

### Phase 2 — Navigation Flow (Category → Mode → Count)
- Build Category Select, Mode Select, and Question Count screens (Sections 6.3–6.5) with back navigation and breadcrumbs.
- Store selections in state. Enforce count rules (default 10, max 50).
- **Done when:** a player can walk from category to a "Start Game" click with all selections captured.

### Phase 3 — Question Data & Round Builder
- Create the 4 JSON question banks (Section 8) — start with ~10–15 questions each, structured to grow to 50.
- Implement round building: shuffle bank, take N, shuffle MC options, initialize the round state and timer.
- **Done when:** starting a game produces a correct in-memory round of N questions from the right bank.

### Phase 4 — Gameplay Screen (core loop)
- Build the HUD (name, progress, timer, score), question card, and both answer inputs (MC + type) per Section 6.6.
- Implement answer checking (MC index match; type mode: trim/case-insensitive/accepted-answers).
- Advance one question at a time; record each answer with its topic tag.
- **Done when:** a player can answer every question and reach the end of the round with recorded results (feedback/sound added next).

### Phase 5 — Feedback & Sound System
- Implement correct/wrong animations, the "+XP" pop, and the wrong-answer explanation (Section 7).
- Add and preload sounds (correct, wrong, click, start, complete) with Howler.js; add a persistent mute toggle.
- **Done when:** every answer gives instant visual + audio feedback; wrong answers always explain the correct answer; mute works.

### Phase 6 — Results Widget
- Build the end-of-round widget cards: score, time, accuracy, focus area (Section 6.7).
- Compute the focus area from missed `topic` tags; add the celebration for perfect/high scores.
- Wire "Play Again", "Change topic/mode", and "Exit".
- **Done when:** finishing a round shows accurate widget stats and correct next-step buttons.

### Phase 7 — Backgrounds & Visual Polish
- Add the rotating background themes and the "different background each new game" logic (Section 9).
- Add screen transitions, hover/tap micro-animations, and final responsive polish for mobile.
- Ensure accessibility items (contrast, keyboard, ARIA, reduced-motion).
- **Done when:** each new round has a fresh background and the app looks polished on phone and laptop.

### Phase 8 — Goodbye Flow & Final QA
- Build the personalized goodbye screen (Section 6.8) and the return-visit greeting.
- Add the privacy micro-copy.
- Full QA pass: complete rounds in all 4 category+mode combos, test count edge cases (5, 10, 50, and > bank size), test mute, test on mobile.
- **Done when:** all acceptance criteria in this doc pass.

### Phase 9 (Optional / Future) — Content Expansion & Extras
- Grow each question bank toward 40–50 questions.
- Optional extras: streak bonuses, daily challenge, difficulty scaling, best-score history, more ranks/badges, hint system.

---

## 12. Non-Functional Requirements

- **Performance:** initial load under ~3s on a typical school Chromebook; feedback under 300ms; sounds preloaded.
- **Responsiveness:** usable from 360px wide up to desktop.
- **Browser support:** latest Chrome, Safari, Edge, Firefox.
- **Offline-friendly:** since it's static + local JSON, it should work with no/poor network after first load (bonus: make it a basic PWA).
- **Privacy/safety:** as in Section 2.3 — first name only, stored locally, no accounts, no tracking.
- **Maintainability:** questions live in easy-to-edit JSON so non-developers can add content.

---

## 13. Out of Scope (v1)
- User accounts, login, cloud save, or leaderboards across devices.
- Real code execution / a Python interpreter (questions are quiz-style, not a coding sandbox).
- Multiplayer.
- Teacher/admin dashboards.
(These are candidates for a future version.)

---

## 14. Appendix — Sample Questions (starter content)

**Basic — Multiple Choice**
- Q: "Which symbol starts a comment in Python?" Options: `//`, `#`, `<!-- -->`, `**`. Correct: `#`. Explanation: "In Python, anything after `#` on a line is a comment and is ignored by the computer."

**Basic — Type the Answer**
- Q: "Type the function used to display text on the screen." Accepted: `print`, `print()`. Explanation: "`print()` shows text or values on the screen."

**Intermediate — Multiple Choice**
- Q: "What does `range(3)` produce values for?" Options: `1,2,3`, `0,1,2`, `0,1,2,3`, `3,2,1`. Correct: `0,1,2`. Explanation: "`range(3)` starts at 0 and stops before 3, so it gives 0, 1, 2."

**Intermediate — Type the Answer**
- Q: "Type the list method that adds one item to the end of a list." Accepted: `append`, `append()`, `.append()`. Explanation: "`list.append(x)` adds `x` to the end of the list."

---

*End of PRD v1.0*

# PyQuest — Task Breakdown

Derived from `Python_Learning_Game_PRD.md`. Tasks are atomic (one clear unit of work each), grouped into the same phases as the PRD (Section 11), and ordered so each task only depends on tasks above it. Check items off as completed.

Legend: `[ ]` todo · depends on task IDs in parentheses.

---

## Phase 0 — Project Setup
*Goal: runnable skeleton with global state wired up.*

- [x] **P0.1** Scaffold a Vite + React project in the repo root.
- [x] **P0.2** Install and configure Tailwind CSS (config file, directives in the base CSS, verify a utility class renders). (P0.1)
- [x] **P0.3** Install Framer Motion. (P0.1)
- [x] **P0.4** Install Howler.js. (P0.1)
- [x] **P0.5** Create folder structure: `src/screens/`, `src/components/`, `src/data/`, `src/context/`, `src/utils/`, `src/assets/sounds/`, `src/assets/backgrounds/`. (P0.1)
- [x] **P0.6** Define the global state shape from PRD Section 10 as a `GameContext` (React Context + `useReducer` or `useState`), covering: `playerName`, `soundOn`, `selectedCategory`, `selectedMode`, `questionCount`, `currentRound`, `lastBackground`, `bestScore`. (P0.5)
- [x] **P0.7** Wrap the app in `GameContext.Provider` at the root. (P0.6)
- [x] **P0.8** Build a simple state-based screen router (e.g. `currentScreen` string in context + a `switch`/lookup component) — no external routing library needed. (P0.6)
- [x] **P0.9** Write `localStorage` helper module: `getItem`/`setItem` wrappers, plus typed helpers `getPlayerName`/`setPlayerName`, `getSoundOn`/`setSoundOn`, `getBestScore`/`setBestScore`. (P0.5)
- [x] **P0.10** On app load, hydrate `playerName`, `soundOn`, and `bestScore` from `localStorage` into context. (P0.6, P0.9)
- [x] **P0.11** Render a placeholder Home screen (plain heading, no styling polish yet) through the screen router to confirm the pipeline works end-to-end. (P0.8)
- [x] **P0.12** Manually verify: `npm run dev` starts, placeholder screen renders, a value written to context is readable after a hot reload of a child component. (P0.1–P0.11)

**Phase 0 done when:** app runs locally, shows a placeholder home screen, state can be read/written.

---

## Phase 1 — Landing Page + Name Entry + Welcome
*Goal: player can start, enter a name, and be greeted by it.*

- [x] **P1.1** Build static Landing Page layout: title/logo "PyQuest", tagline, primary CTA button "Start Your Quest ▶". (P0.11)
- [x] **P1.2** Add "What you'll unlock" badge/card section with the 4 sample badges from PRD 6.1. (P1.1)
- [x] **P1.3** Add hero motion (floating code snippets or gradient/particle motion) using Framer Motion. (P1.1, P0.3)
- [x] **P1.4** Add optional rotating "Did you know?" Python fact component (static array, cycles on interval). (P1.1)
- [x] **P1.5** Add the privacy/safety micro-line from PRD 2.3 to the Landing Page. (P1.1)
- [x] **P1.6** Wire "Start Your Quest" button to navigate to the Name Entry screen via the screen router. (P1.1, P0.8)
- [x] **P1.7** Build Name Entry screen: single text input with placeholder "What should we call you, coder?". (P0.8)
- [x] **P1.8** Implement name validation: 1–20 chars, letters/numbers/spaces only, trim whitespace; show a gentle inline prompt on empty/invalid submit. (P1.7)
- [x] **P1.9** On valid submit, persist name to `localStorage` and context, then show a personalized welcome animation ("Welcome, {name}! Ready to level up? 🚀"). (P1.8, P0.9)
- [x] **P1.10** On Name Entry mount, check `localStorage` for an existing name; if present, show "Welcome back, {name}!" state with an option to change the name instead of the blank input. (P0.10, P1.7)
- [x] **P1.11** After welcome animation, auto-advance (or "Continue" tap) to Category Select placeholder screen. (P1.9, P0.8)
- [x] **P1.12** Manually verify: fresh browser profile → land → start → enter name → welcomed; reload → "welcome back" path triggers; invalid inputs (empty, 21+ chars, symbols) are rejected with a friendly message. (P1.1–P1.11)

**Phase 1 done when:** a player can start, enter a name, and be greeted by it.

---

## Phase 2 — Navigation Flow (Category → Mode → Count)
*Goal: player can walk from category to a "Start Game" click with all selections captured.*

- [x] **P2.1** Build Category Select screen: two tappable cards (Basic Python / Intermediate Python) with subtitles and badges from PRD 6.3. (P1.11)
- [x] **P2.2** Add distinct icon/illustration and hover/tap animation per category card. (P2.1, P0.3)
- [x] **P2.3** Add "← Back" affordance from Category Select to Name Entry/Landing. (P2.1, P0.8)
- [x] **P2.4** On category card select, store `selectedCategory` in context and navigate to Mode Select. (P2.1, P0.6)
- [x] **P2.5** Build Mode Select screen: two cards (Multiple Choice / Type the Answer) with descriptions from PRD 6.4. (P2.4)
- [x] **P2.6** Add breadcrumb on Mode Select showing chosen category (e.g., "Basic Python ›"). (P2.5)
- [x] **P2.7** On mode card select, store `selectedMode` in context and navigate to Question Count screen. (P2.5, P0.6)
- [x] **P2.8** Build Question Count screen: slider plus quick-pick chips (10 / 20 / 30 / 50), default value 10. (P2.7)
- [x] **P2.9** Enforce min 5 / max 50 bounds on the count control. (P2.8)
- [x] **P2.10** Add "Start Game ▶" button that stores `questionCount` in context. (P2.8, P2.9, P0.6)
- [x] **P2.11** Add back navigation across Category → Mode → Count preserving already-made selections. (P2.3, P2.6, P2.10)
- [x] **P2.12** Manually verify: full click-through Category → Mode → Count → Start captures all three selections correctly in context/devtools; back navigation preserves prior picks; count control respects 5–50 bounds. (P2.1–P2.11)

**Phase 2 done when:** a player can walk from category to a "Start Game" click with all selections captured.

---

## Phase 3 — Question Data & Round Builder
*Goal: starting a game produces a correct in-memory round of N questions from the right bank.*

- [x] **P3.1** Define the question JSON schema as documented in PRD 8.2 (shared shape reference, not enforced by code yet). (none)
- [x] **P3.2** Author `basic-multiple_choice.json` with 10–15 questions covering PRD 8.3 basic topics, each with `id`, `category`, `mode`, `topic`, `question`, `options`, `correctIndex`, `explanation`. (P3.1)
- [x] **P3.3** Author `basic-type.json` with 10–15 questions, each with `acceptedAnswers` instead of `options`/`correctIndex`. (P3.1)
- [x] **P3.4** Author `intermediate-multiple_choice.json` with 10–15 questions covering PRD 8.3 intermediate topics. (P3.1)
- [x] **P3.5** Author `intermediate-type.json` with 10–15 questions using `acceptedAnswers`. (P3.1)
- [x] **P3.6** Write a loader util that maps `(category, mode)` → the correct JSON bank import. (P3.2, P3.3, P3.4, P3.5)
- [x] **P3.7** Write a shuffle utility (Fisher–Yates) for arrays, reused for both question selection and MC option order. (none)
- [x] **P3.8** Write `buildRound(bank, requestedCount)`: shuffles bank, takes `min(requestedCount, bank.length)`, and returns the selected list plus a flag/message if capped. (P3.6, P3.7)
- [x] **P3.9** Within `buildRound`, shuffle each multiple-choice question's `options` array and remap `correctIndex` to match the new order. (P3.8)
- [x] **P3.10** On "Start Game", call `buildRound` with context's `selectedCategory`/`selectedMode`/`questionCount`, and initialize `currentRound` (`questions`, `currentIndex: 0`, `answers: []`, `startTime`, `score: 0`). (P3.8, P3.9, P2.10, P0.6)
- [x] **P3.11** If the bank was capped (requested > available), surface the "This quest has N questions — playing all of them!" notice before/at round start. (P3.8, P3.10)
- [x] **P3.12** Manually verify: for each of the 4 category+mode combinations, starting a round with counts 5, 10, and a number exceeding bank size produces the expected question list length, non-repeating question ids, and shuffled MC option order (log `currentRound` to confirm). (P3.2–P3.11)

**Phase 3 done when:** starting a game produces a correct in-memory round of N questions from the right bank.

---

## Phase 4 — Gameplay Screen (core loop)
*Goal: a player can answer every question and reach the end of the round with recorded results.*

- [x] **P4.1** Build HUD bar: player name, "Question X / N" progress, live timer, running score/XP display. (P3.10)
- [x] **P4.2** Implement timer logic: start on round init (`startTime`), tick every second for display, stop/record `endTime` on last question submit. (P4.1, P3.10)
- [x] **P4.3** Build Question Card component: renders question text, and a monospace/syntax-highlighted code block when `code` is present. (P3.10)
- [x] **P4.4** Build Multiple Choice answer component: 3–4 single-select option buttons. (P4.3)
- [x] **P4.5** Build Type-the-Answer component: text input + Submit button, Enter key also submits. (P4.3)
- [x] **P4.6** Implement MC grading: compare selected option index to (shuffled) `correctIndex`. (P4.4)
- [x] **P4.7** Implement Type-mode grading: trim whitespace, lowercase-compare against each string in `acceptedAnswers`. (P4.5)
- [x] **P4.8** On submit, lock further input for the current question (disable option buttons / input+button). (P4.6, P4.7)
- [x] **P4.9** Record each answer into `currentRound.answers` as `{ questionId, given, isCorrect, topic }` and update running `score`. (P4.6, P4.7, P0.6)
- [x] **P4.10** Implement "Next ▶" control (manual or auto-advance) that increments `currentIndex` and unlocks the next question's inputs. (P4.9)
- [x] **P4.11** ~~Add a "Skip" control that records the question as unanswered/wrong and advances.~~ Superseded per user feedback: replaced with Back/Next navigation — clicking "Next" without answering defers the question (not graded) and re-queues it to appear again at the end of the round, one by one, until every question has an answer. (P4.10)
- [x] **P4.12** On advancing past the final question, finalize `endTime` and navigate to the Results screen (placeholder for now). (P4.10, P4.2, P0.8)
- [x] **P4.13** Manually verify: play a full round in each of the 4 bank combinations; confirm progress counter, timer, and score update correctly, and that `currentRound.answers` has one accurate entry per question with correct `topic` tags after the round ends. (P4.1–P4.12)

**Phase 4 done when:** a player can answer every question and reach the end of the round with recorded results (feedback/sound added next).

---

## Phase 5 — Feedback & Sound System
*Goal: every answer gives instant visual + audio feedback; wrong answers always explain; mute works.*

- [x] **P5.1** Source/generate royalty-free sound assets: correct, wrong, button click, round start, round complete (fanfare) — each under 1.5s. (none)
- [x] **P5.2** Set up Howler.js sound manager: preload all 5 sounds on app init. (P5.1, P0.4)
- [x] **P5.3** Build a persistent mute/unmute toggle component, wired to `soundOn` in context and `localStorage`. (P0.9, P0.6)
- [x] **P5.4** Make the sound manager respect `soundOn` before playing any sound. (P5.2, P5.3)
- [x] **P5.5** Place the mute toggle so it's visible/available on every screen (e.g., persistent layout shell). (P5.3, P0.8)
- [x] **P5.6** Implement correct-answer visual feedback: green flash/checkmark burst, glowing selected option, floating "+10 XP" pop. (P4.8, P0.3)
- [x] **P5.7** Implement correct-answer copy rotation (e.g., "Nailed it! 🎯", "Boom! Correct 💥", "You're on fire 🔥") picked randomly per correct answer. (P5.6)
- [x] **P5.8** Play the correct sound on a correct answer. (P5.6, P5.4)
- [x] **P5.9** Implement wrong-answer visual feedback: gentle red shake/soft "X", correct option highlighted in green. (P4.8, P0.3)
- [x] **P5.10** Display the question's `explanation` text on a wrong answer. (P5.9)
- [x] **P5.11** Implement wrong-answer copy rotation (e.g., "Almost! Here's the trick 👇", "No worries — now you know! 💡"). (P5.9)
- [x] **P5.12** Play the wrong sound on a wrong answer. (P5.9, P5.4)
- [x] **P5.13** Play the click sound on relevant button interactions (option select, submit, next). (P5.4)
- [x] **P5.14** Play the round-start sound when gameplay begins, and the fanfare sound when the round completes. (P5.4, P3.10, P4.12)
- [x] **P5.15** Ensure color is never the sole signal for correct/wrong (pair with icon + text) per accessibility requirement. (P5.6, P5.9)
- [x] **P5.16** Manually verify: every correct/wrong answer produces the right visual + sound within ~300ms; explanation always shows on wrong; toggling mute silences all sounds immediately and the preference survives a page reload. (P5.1–P5.15)

**Phase 5 done when:** every answer gives instant visual + audio feedback; wrong answers always explain the correct answer; mute works.

---

## Phase 6 — Results Widget
*Goal: finishing a round shows accurate widget stats and correct next-step buttons.*

- [x] **P6.1** Build Score card: correct vs. wrong count, XP/points total, a fun rank label derived from score/accuracy thresholds. (P4.9)
- [x] **P6.2** Build Time card: total time taken (mm:ss) from `startTime`/`endTime`, optional average time per question. (P4.2)
- [x] **P6.3** Build Accuracy card: percentage correct with a progress ring/bar. (P4.9)
- [x] **P6.4** Implement focus-area computation: tally missed answers by `topic`, surface the top 1–2 tags. (P4.9)
- [x] **P6.5** Build Focus-area card: "Practice more: {topics}" using P6.4 output, or a celebratory "Flawless run!" message when there are zero misses. (P6.4)
- [x] **P6.6** Add scaled celebration animation/confetti (bigger for higher scores). (P6.1, P0.3)
- [x] **P6.7** Wire "Play Again" button: navigate back to Category Select, reset round-specific state, trigger new background selection (stub until Phase 7). (P6.1–P6.6, P0.8)
- [x] **P6.8** ~~Wire "Change topic / mode" shortcut: navigate directly back to Category or Mode Select~~ Implemented as "Change Mode" → jumps straight to Mode Select, keeping the current category (a faster, distinct alternative to Play Again's full Category Select restart). (P6.7)
- [x] **P6.9** Wire "Exit" button: navigate to Goodbye screen (placeholder until Phase 8), persist `bestScore` if this round beat it. (P6.1, P0.9)
- [x] **P6.10** Manually verify: after completing rounds with different outcomes (all correct, all wrong, mixed), all four widget cards show accurate numbers and the focus area matches actually-missed topics; all three action buttons navigate correctly. (P6.1–P6.9)

**Phase 6 done when:** finishing a round shows accurate widget stats and correct next-step buttons.

---

## Phase 7 — Backgrounds & Visual Polish
*Goal: each new round has a fresh background and the app looks polished on phone and laptop.*

- [x] **P7.1** Create/source 5–6 distinct background themes (Neon Grid, Space Coder, Sunset Gradient, Cyber Green, Retro Arcade, Aurora) as CSS gradients or image assets. (none)
- [x] **P7.2** Build a background-selection util: picks a theme different from `lastBackground` in context, updates `lastBackground`. (P7.1, P0.6)
- [x] **P7.3** Apply the selected background at the app-shell level so it persists through a round. (P7.2, P0.8)
- [x] **P7.4** Trigger a new background pick on every "Play Again" and on fresh app start. (P7.2, P6.7)
- [x] **P7.5** Add a readability overlay (scrim/contrast layer) behind text on top of backgrounds. (P7.1)
- [x] **P7.6** Add slide/fade screen transitions between all screens using Framer Motion. (P0.8, P0.3)
- [x] **P7.7** Add hover/tap micro-animations to remaining interactive elements not yet covered (buttons, chips, toggles). (P2.2, P5.6)
- [x] **P7.8** Do a mobile-responsive pass: verify layouts from 360px width up through desktop breakpoints on every screen. (all prior screen work) — found and fixed a real overlap bug: gameplay HUD's XP text collided with the fixed mute toggle at narrow widths.
- [x] **P7.9** Verify WCAG AA color contrast for text against all background themes; adjust overlay/opacity as needed. (P7.5) — quantitatively verified via relative-luminance contrast ratios against each theme's brightest region; raised scrim from 55% to 75% opacity to clear AA for the smallest text (slate-400) everywhere.
- [x] **P7.10** Ensure all interactive elements are keyboard-navigable (tab order, focus states) and Enter submits type-mode answers (already in P4.5 — verify here). (P4.5)
- [x] **P7.11** Add `alt` text / ARIA labels to icons and buttons across all screens. (all prior screen work)
- [x] **P7.12** Implement `prefers-reduced-motion` handling to reduce/skip heavy animations. (P7.6, P5.6, P5.9, P6.6)
- [x] **P7.13** Manually verify: play 3 consecutive rounds and confirm no immediate background repeat; check contrast and layout on a ~360px viewport and a desktop viewport; tab through a full round using only the keyboard. (P7.1–P7.12) — also found and fixed a real crash: `AnimatePresence` kept the Results screen mounted mid-exit-animation while Play Again/Change Mode/Exit nulled `currentRound`, throwing on re-render; fix was to stop nulling it since the next round always fully overwrites it anyway.

**Phase 7 done when:** each new round has a fresh background and the app looks polished on phone and laptop.

---

## Phase 8 — Goodbye Flow & Final QA
*Goal: all acceptance criteria in the PRD pass.*

- [x] **P8.1** Build the Goodbye screen: personalized farewell using player name, shows best/last score if available. (P6.9, P0.9)
- [x] **P8.2** Add "Back to Home" button on Goodbye screen, resetting round state but keeping saved name/preferences. (P8.1, P0.8)
- [x] **P8.3** Verify/finish the "welcome back" return-visit greeting path end-to-end (from Phase 1) alongside the Goodbye flow. (P1.10, P8.1)
- [x] **P8.4** Confirm the privacy micro-copy from PRD 2.3 appears wherever specified (Landing Page at minimum). (P1.5)
- [x] **P8.5** Full QA pass: complete a round in each of the 4 category+mode combinations start-to-finish. (Phases 1–7 complete)
- [x] **P8.6** QA count edge cases: 5, 10, 50, and a request exceeding bank size, confirming capping message appears when relevant. (P3.11, P8.5)
- [x] **P8.7** QA mute toggle: verify it silences sounds immediately and persists across reload and across all screens. (P5.3, P8.5)
- [x] **P8.8** QA on an actual mobile device or emulated ~360–414px viewport: full flow from Landing to Goodbye. (P7.8, P8.5)
- [x] **P8.9** Cross-browser smoke test on latest Chrome, Safari, Edge, Firefox. (P8.5) — tested Chromium, Firefox, and WebKit engines directly (all pass, zero errors); Edge shares Chromium's engine so the Chromium result carries over. Could not test proprietary Safari/Edge builds themselves in this environment.
- [x] **P8.10** Verify feedback latency: correct/wrong reaction appears in under 300ms after submit. (P5.16, P8.5) — measured in-browser (excluding test-harness overhead): ~20–32ms, well under target.
- [x] **P8.11** Verify initial load time is under ~3s on a throttled/mid-tier device profile. (P8.5) — production build under 4x CPU throttling + ~1.6Mbps/150ms-latency network: interactive at ~1.96s.
- [x] **P8.12** Run through every PRD "Acceptance" line item (Sections 6.1–9.3) as a final checklist and fix any gaps found. (P8.5–P8.11) — all pass. One known, explicitly-optional gap: no service worker/PWA manifest, so the app isn't guaranteed usable after a hard refresh with zero network (PRD flags this as "bonus"); everything else (no backend calls, no trackers, name-only localStorage) holds.

**Phase 8 done when:** all acceptance criteria in the PRD pass.

---

## Phase 9 — Content Expansion & Extras (Optional / Future)
*Not required for v1 sign-off; pick up after Phase 8 if time allows.*

- [x] **P9.1** Expand `basic-multiple_choice.json` toward 40–50 questions, keeping topics distinct from other banks. (P3.2, P8.12) — grew from 12 to 42.
- [x] **P9.2** Expand `basic-type.json` toward 40–50 questions. (P3.3, P8.12) — grew from 12 to 42.
- [x] **P9.3** Expand `intermediate-multiple_choice.json` toward 40–50 questions. (P3.4, P8.12) — grew from 13 to 43.
- [x] **P9.4** Expand `intermediate-type.json` toward 40–50 questions. (P3.5, P8.12) — grew from 13 to 43. All 4 banks validated programmatically (unique ids, no duplicate question text across banks, valid correctIndex/acceptedAnswers) and spot-checked for factual accuracy.
- [x] **P9.5** (Optional) Add streak bonuses to scoring. (P8.12) — milestone bonuses at 3/5/10 in a row (+5/+15/+30 XP), shown via a HUD streak counter and a bonus badge; verified score progression matches exactly.
- [x] **P9.6** (Optional) Add a daily challenge mode. (P8.12) — deterministically seeded (mulberry32 PRNG keyed on the date) 10-question round mixing all 4 banks/modes; same day always yields the same questions in the same order (verified across independent sessions), with a completion record shown on Home ("Replay (Best: N XP)").
- [x] **P9.7** (Optional) Add difficulty scaling using the `difficulty` field already in the schema. (P3.1, P8.12) — rounds now sort the randomly-selected questions by difficulty ascending, so every round ramps from easy to hard; verified via the actual `difficulty` sequence across multiple rounds.
- [x] **P9.8** (Optional) Add best-score history (beyond single `bestScore`). (P0.9, P8.12) — last 10 rounds (score, accuracy, category, mode, date) stored in `localStorage` and shown on the Goodbye screen.
- [x] **P9.9** (Optional) Add more ranks/badges beyond the initial set. (P6.1, P8.12) — expanded from 5 to 9 rank tiers.
- [x] **P9.10** (Optional) Add a hint system for gameplay questions. (P8.12) — MC eliminates one wrong option (50/50-style); Type mode reveals the first letter. One hint per question, no XP penalty.

---

## Non-Functional Checks (cross-cutting, verify at relevant phase boundaries)
- [x] **NF.1** No backend/network calls introduced anywhere except loading static assets. (ongoing, check at P8.5) — grepped for fetch/XHR/axios: none found.
- [x] **NF.2** No third-party trackers/analytics added. (ongoing, check at P8.5) — grepped for analytics/gtag/etc.: none found.
- [x] **NF.3** Only first name/nickname is collected and only stored via `localStorage`. (P1.9, check at P8.5)
- [ ] **NF.4** App remains usable with no network after first load (bonus: basic PWA manifest/service worker). (P8.11) — NOT implemented; no service worker/manifest exists, so a hard refresh while offline isn't guaranteed to work. Explicitly marked "bonus" in the PRD — candidate for Phase 9.

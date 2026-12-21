# CELPIP Coach v8

A small offline study app for Afolabi's CELPIP General test on December 24, 2026. The study plan is 12 days, December 12 through December 23, 2026, with a target of CLB 12 in Listening, Reading, Writing and Speaking. December 23 is light review only.
Plain HTML, CSS and JavaScript. No frameworks, no UI library, no build step, no server code.

Live path when deployed: `https://afolabi-adesina-m.github.io/NA-Skills-Portfolio/celpip/`
(the page has `<meta name="robots" content="noindex">`, so search engines skip it).

v6 adds a short grammar lesson and a lesson-first step before practice. v5 rebuilt the layout and navigation.
Content, games, the draft checker, the calendar, the phrase bank and saved progress still carry over. The storage key is unchanged.

## What is new in v7: section menu

* **Menu** (hamburger icon in the top bar, or the "CELPIP sections" tiles on the home screen): 12 entries, grouped Listening, Reading, Writing (Task 1, Task 2) and Speaking (Tasks 1 to 8).
* Every section has four tabs: **Lesson, Tips, Practice, Progress**. A "Jump to" list at the top switches sections without going back.
* **Home** and **Menu** buttons sit in the top bar on every page, next to Back. On narrow phones the AA avatar is hidden to make room (Settings stays).
* **Lesson first, skip any time:** each section opens on a short Lesson. "Skip to practice" is always there, next to "Got it, start practice". Writing practice still uses the v6 "Lesson first" step before a prompt, with its own skip link.
* **Writing 1 and 2** reuse the existing prompts, Lessons 1 to 3, Grammar lesson, Baby Steps, timed drafts and CLB estimates.
* **Speaking 1 to 8**: prep and speaking timers with the real time limits, two or three practice prompts per task, a self check list and a 1 to 5 self rating.
* **Listening and Reading**: two short original drills each. The listening drill reads a script aloud once with the device voice (Web Speech API), with a notes pad (three columns for viewpoint drills), then shows the questions.
* **Tips** are paraphrased from free YouTube videos by HZad Education - Coaching Central, E2 CELPIP, Teacher Mike (ExpressPrep), CareerAxis and Phoenix Celpip. Each tip is tagged with its channel and video. They are coaches' advice, not official CELPIP rules, and coaches do not always agree (the tips say so where it matters). A tip with no video tag is a study habit written for this app. The Credits box lists the channels and videos used on that page, plus popular HZad videos. Sources live in `sections-data.js` (`TIP_SOURCES` and `CHANNELS`); a source with no `ch` field counts as HZad. December 2026 added about 85 tips from 19 videos.
* New files: `sections-data.js` (lessons, tips, prompts, drills, credits) and `sections.js` (menu and section pages). New routes: `#/menu`, `#/menu/<skill>`, `#/section/<id>/<tab>`.
* New saved fields in the same `celpip-coach-v4` key: `sections` (practice log and lesson flag per section) and `sectionLast`. Nothing existing is renamed.
* Service worker cache for that tips update was `celpip-email-coach-v8`. The current cache is `celpip-email-coach-v11`.
* On a Tips tab, the first time a video appears it keeps the normal watch link. Later appearances of the same video on that page are labelled as a duplicate and point back to the first appearance, so each video is watched once. Friend videos that were missing or unused sit in a short Videos to watch list on the matching Tips tabs. Pelumi Agboola videos were not cited by Coach tips before this change. A short set of his full CELPIP lessons now sits in that same watch list.

## How it is laid out

There is no bottom tab bar any more. Every screen works the same way: **launchpad, then app, then back**.

**Launchpad** (the home screen): a dark shell bar ("CELPIP Coach", settings, avatar AA) and five groups of same-size tiles, 2 per row on a phone:

| Group | Tiles |
|---|---|
| Today | Today's task (Day N of 12 and the one next action), Daily Warm-up, Streak |
| Learn | Lesson 1, Lesson 2, Lesson 3, Grammar (subject-verb agreement), Phrase Bank, Watch List, Baby Steps |
| Practice | Task 1 Emails (done count), Task 2 Surveys, Timed Draft (opens your next unfinished Task 1 on the Write tab) |
| Games | One tile per game with your best score |
| Progress | 12-Day Plan, CLB estimate |

**Every app page** uses the same frame:
* Shell bar with a back arrow and the page title.
* Header with the title, a subtitle and key status (timer, score, CLB).
* Content.
* A footer bar pinned to the bottom. The one main action is the blue button on the right. Back, Cancel or Quit sit on the left. Each screen has only one blue button.

**Prompt lists** (Task 1 and Task 2): search box, filter chips (All, Not started, In progress, Done), and status labels in grey, orange or green with the best CLB.
Tap a prompt to open its page, with tabs **Prompt, Plan, Write, Model answer, Review**.
The timer starts the first time you open Write, and shows in the header. If you try to leave a draft that is in progress, a dialog asks first (your text is saved either way).

**Step by step screens**: Lessons 1 and 2, the grammar lesson, and the Sandwich Sort game show numbered steps, one step per screen, with Previous and Next in the footer. Lesson 1 uses: 1 Who I am, 2 Why I write, 3 How it hurts me, 4 What I want, 5 Thank you.

**Lesson first**: opening a Task 1 email, a Task 2 survey, or Timed Draft shows a short Lesson first step until the linked lesson is finished. The blue button is Start lesson. Skip to practice is a smaller text link. Task 1 links to Lesson 1, 2 or 3 (the one that fits, or the next one you have not finished) and then the grammar lesson. Task 2 links to the grammar lesson. Lesson 3's own timed draft does not ask you to finish Lesson 3 first. Skip does not erase saved progress.

**Feedback**: coloured message strips (blue info, green success, orange warning, red error), small toasts for quick confirmations,
and dialogs only for real confirmations. Confetti only plays when you finish a lesson or a game.

**Settings** (gear icon): dark theme, reduced motion (also follows the phone setting), app version.

The CLB number is an **estimate** from simple rules in `checker.js`. It is not an official CELPIP score.

## Files (everything goes into `docs/celpip/`)

```
index.html      shell bar, pages, footer bar, dialog, toasts
styles.css      light and dark themes, tiles, pages, lists, wizard, strips
ui.js           small UI kit: icons, tiles, footer bar, message strips, status labels, wizard steps, dialog
content.js      prompts, model answers, phrases, game data, watch list (same as v4)
checker.js      draft checker and CLB estimate, also runs in Node (same as v4)
fx.js           confetti, rings, shake, toasts
games.js        the six games and the daily warm-up
lessons.js      Lessons 1 to 3, plus Grammar: subject-verb agreement
app.js          state, migration, router, launchpad, pages, calendar, writer, review
sw.js           offline cache
manifest.json   install info (scope ./)
icons/          app icons
```

## Offline cache and updates

* `sw.js` uses cache `celpip-email-coach-v11`, scope `./` (only the celpip folder).
* It calls `skipWaiting()` and `clients.claim()`, and removes older `celpip-email-coach-*` caches.
* Files come cache-first, so HTML, CSS and JS always match one version.
* **To ship a change:** edit the files, then bump `CACHE` in `sw.js` (for example to `celpip-email-coach-v12`).
  Open pages will show "Update available, tap to refresh".
* The first visit after a new cache goes live may still show the previous version for one load while the new worker installs. The next load is current.

## Saved progress

* v8 keeps the same localStorage key as v4 through v7: `celpip-coach-v4` (schema 4). Nothing is renamed, so scores, drafts and history still load.
* Starting this plan moves older day-completion flags into `planArchive`. They stay on the device and do not count toward the 12 days. `activePlan` stays `clb12-18-2026-12`, so completion flags already stored by date for December 12 to 19 still count. Scores, drafts and other saved fields are not reset.
* The grammar lesson adds `lessonGrammarCompletions` (starts at 0 when missing) and `lessonsTouched.4`. Drafts, scores, streak and the other fields stay as they are.
* `seenV5` is still the one-time "New look" toast from v5.
* The v2/v3 migration is still there: on a first run with no v4 data it copies progress from `celpip-email-coach-v1`
  (it also checks `celpip-email-coach-v3` and `-v2`). The old key is left alone as a backup.

## Run it locally

```bash
cd docs && python3 -m http.server 8765
# open http://localhost:8765/celpip/
```

## Deploy

This folder is `docs/celpip/` in the `NA-Skills-Portfolio` repo. Commit and push. GitHub Pages serves it under `/NA-Skills-Portfolio/celpip/`. All paths are relative.

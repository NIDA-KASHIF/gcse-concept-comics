# 💥 Concept Comics · GCSE in Panels

Hard GCSE ideas explained **one comic panel at a time**, for students aged 14–16.

Each lesson is a short comic. Zara (a student) asks the questions real students ask, and Kip (a robot guide) explains. Checkpoints along the way find misunderstandings and explain them.

## Lessons

| Subject | Lesson | Spec area |
|---|---|---|
| 🔬 Science | Photosynthesis: Food from Light | Biology / Combined Science: Bioenergetics |
| 💻 Computer Science | Binary: How Computers Count | Data representation |
| 🌍 Geography | Plate Margins: Why the Ground Shakes | Natural / tectonic hazards |
| 📜 History | Why Did the First World War Start? | e.g. AQA Conflict and tension 1894–1918 |

## Features

- **One idea per panel**: a caption, one visual (equation, place-value table, cross-section, timeline) and two or three speech bubbles
- **Simpler switch** rewrites hard sentences in easier language
- **Tap-to-define** key terms
- **Checkpoints** where every wrong answer explains the misconception behind it
- **Read aloud** (browser speech) for weaker readers
- **Flashcards** of key terms at the end of each lesson
- **Progress saved** on the device (localStorage)
- **Design notes** for each lesson: learning objective, prior knowledge, why this order, misconceptions targeted, design decisions and a quality checklist
- Mobile-first, swipe and arrow-key navigation

## Run it

It is one self-contained file. Open `index.html` in a browser; nothing to install or build.

### Publish with GitHub Pages

1. Repo **Settings → Pages**
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`
3. Your site appears at `https://nida-kashif.github.io/gcse-concept-comics/`

## Add a lesson

Lessons live in the `LESSONS` array inside `index.html`. Each lesson has `terms` (glossary), `design` (notes) and `steps`:

- `{k:'p', cap, vis, lines:[{w:'z'|'k', t, s}], tip}`: a panel (`s` = the simpler version of a line; wrap key terms as `[[term]]`)
- `{k:'c', q, o:[[text, correct(0/1), explanation]]}`: a checkpoint
- `{k:'r', points, tip}`: the recap

Visual types: `emoji`, `cards`, `eq`, `bin`, `add`, `tl` (timeline), `svg`.

---

Designed and built by **Nida Kashif**. Content follows common GCSE specifications; students should always check details with their own exam board.

# 💥 Concept Comics · Edexcel GCSE in Panels

Hard GCSE ideas explained **one comic panel at a time**, for students aged 14–16, following the **Pearson Edexcel GCSE (9–1)** specifications for Biology, Chemistry, Physics, Computer Science, Geography B and History.

Each lesson is a short comic. Zara (a student) asks the questions real students ask, and Kip (a robot guide) explains. Checkpoints along the way find misunderstandings and explain them.

**▶ Live app:** https://nida-kashif.github.io/gcse-concept-comics/

## Why this app is useful

Many GCSE students don't struggle because a topic is too hard. They struggle because it arrives as a dense page of text, in the wrong order, with new words left unexplained. Concept Comics tackles those problems directly.

### 🎒 For students (ages 14–16)

- **Less overwhelming.** Each panel teaches one small step, so students never face a wall of text.
- **Learn in a logical order.** Lessons start from a real question students ask (“How did one shooting start a world war?”) and build up to the hardest idea last.
- **No getting stuck on vocabulary.** Tap any underlined word for a short, exam-ready definition.
- **Help for weaker readers.** The **Simpler** switch rewrites hard sentences, and **Read aloud** speaks each panel.
- **Find and fix mistakes straight away.** Checkpoints don't just say “wrong”: each wrong answer explains the misconception behind it.
- **Revision built in.** Every lesson ends with a recap, an exam tip and flip flashcards.
- **Works on a phone.** It needs no login or installation, and progress is saved on the device.

### 👩‍🏫 For teachers and tutors

- A ready-made **starter, homework or catch-up activity** for absent or struggling students.
- **Design notes** for every lesson list the learning objective, assumed prior knowledge and the misconceptions targeted, which helps when planning follow-up teaching.
- Lessons can be shown on a classroom screen panel by panel, with arrow-key navigation.

### 👪 For parents

- A calm, self-paced way to help a teenager revise without needing to know the subject yourself.

### 🛠 For educational content teams

The project shows a repeatable method for turning a **GCSE specification into comic lessons**:

1. Pick one learning objective and list the misconceptions students usually have.
2. Order the ideas from concrete to abstract; put the hardest idea last.
3. Give each idea one panel: a caption, one meaningful visual and two or three speech bubbles.
4. Write a simpler version of every hard line.
5. Add checkpoints whose wrong answers come from real student mistakes.
6. Review every panel against the quality checklist below.

Lessons are plain data files in `data/`, so a subject specialist can add a new one without changing any app code (see **Add a lesson**).

### ✅ Quality checklist used for every panel

| Question | How the app answers it |
|---|---|
| Will a 15-year-old understand this? | Plain words first, tap-to-define terms and a Simpler switch |
| Are concepts introduced in the right order? | Real question → concrete idea → rule → hardest idea last |
| Is there too much on one page? | One idea per panel |
| Does the illustration really help? | Visuals show structure (equations, place-value tables, cross-sections, timelines), not decoration |
| Could it be explained more simply? | Checkpoints reveal where students go wrong, and wrong answers explain why |

## Syllabus coverage

**All 185 lessons are complete**, with 369 quiz checkpoints and 747 key-term flashcards across six subjects.

| Subject | Spec | Topics | Lessons ready |
|---|---|---|---|
| 💻 Computer Science | 1CP2 | 6 | **36 / 36 ✅ complete** |
| 🧬 Biology | 1BI0 (separate science) | 9 | **35 / 35 ✅ complete** |
| ⚗️ Chemistry | 1CH0 (separate science) | 9 | **35 / 35 ✅ complete** |
| 🧲 Physics | 1PH0 (separate science) | 15 | **36 / 36 ✅ complete** |
| 🌍 Geography B | 1GB0 | 9 | **26 / 26 ✅ complete** |
| 📜 History | 1HI0 (Medicine & Western Front, Cold War, Elizabethan England, Weimar & Nazi Germany) | 5 | **17 / 17 ✅ complete** |

**Biology**, **Chemistry** and **Physics** cover every topic across Papers 1 and 2, with Higher-tier content labelled. Every worked calculation has been re-checked.

**Geography B** covers all nine topics across Papers 1–3. Case studies use widely taught examples (e.g. Typhoon Haiyan, Hurricane Katrina, Nepal and Chile earthquakes, India, Mumbai, London); schools may teach different ones.

**History** covers the most commonly taught Edexcel options: Medicine in Britain with the Western Front (Paper 1), the Cold War and Early Elizabethan England (Paper 2), and Weimar and Nazi Germany (Paper 3).

**Computer Science** covers all of Paper 1 (computational thinking, data, computers, networks, issues and impact) and Paper 2 (Python programming). Every Python example's output has been checked by running it.

## Features

- **One idea per panel**: a caption, one visual (equation, place-value table, cross-section, timeline) and two or three speech bubbles
- **Simpler switch** rewrites hard sentences in easier language
- **Tap-to-define** key terms
- **Checkpoints** where every wrong answer explains the misconception behind it
- **Read aloud** (browser speech) for weaker readers
- **Flashcards** of key terms at the end of each lesson
- **Progress saved** on the device (localStorage)
- **Design notes** for each lesson: learning objective, prior knowledge, why this order, misconceptions targeted, design decisions and a quality checklist
- **Search** across every lesson and key term
- **Shareable links** to any subject or lesson (e.g. `#l-cs-binary`)
- Mobile-first, swipe and arrow-key navigation

## Run it

No build tools. Open `index.html` in a browser, or publish with GitHub Pages.

```
index.html        app layout and styles
app.js            navigation, lesson reader, checkpoints, flashcards
data/core.js      characters, shared helpers, quality checklist
data/syllabus.js  full Edexcel topic and lesson map for all 6 subjects
data/*.js         lessons, one or more files per subject
```

### Publish with GitHub Pages

1. Repo **Settings → Pages**
2. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`
3. Your site appears at `https://nida-kashif.github.io/gcse-concept-comics/`

## Add a lesson

1. List the lesson in `data/syllabus.js` under its topic: `['bio-cells','Cells: eukaryotic and prokaryotic','🔬']`.
2. In that subject's data file, call `addLesson({ id, subject, topic, title, emoji, mins, spec, terms, steps, design })` with the same id.
3. If it is a new data file, add a `<script>` line for it in `index.html`.

Each lesson has `terms` (glossary), `design` (notes) and `steps`:

- `{k:'p', cap, vis, lines:[{w:'z'|'k', t, s}], tip}`: a panel (`s` = the simpler version of a line; wrap key terms as `[[term]]`, or `[[term|shown words]]`)
- `{k:'c', q, o:[[text, correct(0/1), explanation]]}`: a checkpoint
- `{k:'r', points, tip}`: the recap

Visual types: `emoji`, `cards`, `eq`, `bin`, `add`, `tl` (timeline), `svg`, `code` (with output), `table`, `arr` (step-by-step boxes for searching and sorting), `flow` (flowchart).

---

Designed and built by **Nida Kashif**. Content follows the Pearson Edexcel GCSE (9–1) specifications. Not endorsed by Pearson; students should always check details with their teacher and the official specification.

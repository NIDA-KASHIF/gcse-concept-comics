# 💥 Concept Comics · GCSE in Panels

Hard GCSE ideas explained **one comic panel at a time**, for students aged 14–16.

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

Lessons are plain data inside `index.html`, so a subject specialist can add a new one without changing any app code (see **Add a lesson**).

### ✅ Quality checklist used for every panel

| Question | How the app answers it |
|---|---|
| Will a 15-year-old understand this? | Plain words first, tap-to-define terms and a Simpler switch |
| Are concepts introduced in the right order? | Real question → concrete idea → rule → hardest idea last |
| Is there too much on one page? | One idea per panel |
| Does the illustration really help? | Visuals show structure (equations, place-value tables, cross-sections, timelines), not decoration |
| Could it be explained more simply? | Checkpoints reveal where students go wrong, and wrong answers explain why |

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

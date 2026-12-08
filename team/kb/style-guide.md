# Style guide

Read this before writing or reviewing anything. It describes how the site already
writes; when it disagrees with a recent published post, the post wins and this file
needs fixing.

## Reader

A Turkish high school student (grades 9 to 12, or preparing for TYT/AYT) studying
alone, usually on a phone, who searched for a specific topic or question type.

## Voice

- Write in Turkish. Address the reader as **sen**, never "siz" and never "öğrenciler".
- Sound like a teacher sitting next to the student: direct, warm, confident.
  Example from the site: "Önce yerine koy. Belirsizlik çıkmıyorsa, iş bitmiştir."
- Short paragraphs. One idea each.
- Bold the one term or move the student must remember, not whole sentences.
- No filler openings ("Bu yazıda sizlere..."), no exaggerated promises about exam results.
- Write the Turkish first-hand. If a sentence reads like a translation, rewrite it.

## Shape of a blog post

Match the newest posts in `app/blog/`. The usual order:

1. `<BlogPost slug="..."/>` at the top, `<BlogPostFooter slug="..."/>` at the bottom.
2. `<p className="lead">` paragraph: what the post covers and why it matters now.
3. Sections as `##` headings. For question-type posts: "Tip 1 — ...", "Tip 2 — ...".
4. In each section: name the pattern, solve one example by hand, end with a
   `> **Refleks:**` line the student can repeat.
5. A summary table ("Ne görüyorsun? | Ne yapıyorsun?") when there are several types.
6. A "Nasıl çalışmalı?" section with a numbered routine.
7. Internal links to the matching topic pages (`/konular/<slug>`) and related posts.

Every post also needs its entry in `lib/blog.ts`: title, description, date, tags from
the existing `TAGS` list, `readingMinutes`, and `relatedTopics` using real topic slugs.

## Math

- Inline math `$...$`, display math `$$...$$` on its own paragraph.
- Use `\dfrac` for fractions in running solutions, as the existing posts do.
- Every `$` has a partner. An unpaired `$` typesets the Turkish text after it as a
  formula. Write a currency amount in words, never with `$`.
- Turkish words inside a formula go in `\text{...}`: `$\text{hız} \cdot \text{süre}$`.
- In `lib/sorular/` and `lib/soru-tipleri/` strings, a LaTeX backslash is written
  twice (`"$\\dfrac{1}{2}$"`) or the string is a `String.raw` template. A single
  backslash silently becomes a tab or disappears.
- In those strings `$$...$$` is display math and may sit inside a sentence. In MDX,
  put display math in its own paragraph.
- Symbols need a command: `\bullet`, `\bigstar`, `\le`, `\cdot`. Do not paste
  a Unicode symbol into a formula.
- Run `node scripts/check-math.mjs <file>` on every file you touch. After a build,
  `npm run check:math` checks every page of the site. Both must report 0 errors.
- Show every step. A student must be able to follow without filling a gap.
- State the final answer on its own line or in `<Cevap>`.
- Worked examples on topic pages use `<Ornek>`, `<Soru>`, `<Ipucu>`, `<Cozum>`, `<Cevap>`
  (see the README).

## Question sets (`lib/sorular/<slug>.ts`)

- Five options, A to E, exam format. `correct` is the zero-based index.
- `difficulty` is one of `Kolay`, `Orta`, `Zor`.
- `solution` is an array of steps; `answer` repeats the correct option.
- Wrong options must come from plausible mistakes, not random numbers.
- Exactly one option is correct. The Checker verifies this.

## Originality

Write new questions in the style of the exam. Do not copy the wording, numbers, or
figures of published exam or textbook questions. "Modelled on question 14" means the
same idea with a new setup and new numbers.

## Titles and search

- The title contains the target query in the words students type.
- `seoTitle` stays under about 60 characters when the title is longer.
- The description says what the student gets, in one or two sentences. It names
  only what is on the page, and puts each thing where the page has it. (A
  description that credited a table with rules the table did not hold failed review.)
- A topic's `questionCount` is the number of `<Ornek>` blocks on the page plus the
  number of quiz questions in `lib/sorular/<slug>.ts`. The site shows it as
  "N çözümlü soru", and a description that gives a number gives the same one.
- Do not write a second page for a query an existing page already answers. Improve
  the existing page instead. Check all three places before writing: `app/blog/`,
  `app/konular/` and `lib/soru-tipleri/`.
- One exception the site already uses: a narrative blog post may sit beside a
  `/soru-tipleri/` catalogue page (as the AYT limit post does) when the brief says so
  and states how the post differs. The post then links to the catalogue page and adds
  something it lacks.

## Video scripts

- 60 to 90 seconds read aloud, one question per video.
- Spoken Turkish: read formulas the way a teacher says them ("x kare eksi dört x").
- The solution in the script matches the page step for step.
- Voice: **Yunus - Net, Sakin, Dinlendirici** on ElevenLabs, voice id
  `8Ib8z5G3HsPoS0fL4hZt`, model `eleven_v4`. Chosen by the owner on 2026-12-03
  after a test line. Use this voice for every video unless the owner changes it.
- One take per script. The owner approves the character count before generation.

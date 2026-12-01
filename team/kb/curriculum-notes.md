# Curriculum notes

## Source of truth

`lib/curriculum.ts` defines every track, unit and topic on the site. Read it before
proposing or writing anything. Do not keep a second copy of the topic list here.

- Tracks: `9`, `10`, `11`, `12`, `tyt`, `ayt`.
- Each topic has a `slug`, `track`, `unit`, `difficulty` (`Kolay`, `Orta`, `Zor`) and
  `status` (`published` or `soon`).
- A topic slug used in a link or in `relatedTopics` must exist in that file.

## Rules for curriculum claims

1. Never state from memory what is or is not in the current curriculum or on the exam.
   Use what the site has already published (the Maarif Modeli posts and the 2026 TYT
   and AYT analysis posts in `app/blog/`) or an official source the owner supplied.
2. If a brief depends on a curriculum fact you cannot find in those places, stop and
   ask the owner. Do not guess.
3. Name the grade or exam every piece is for. A piece for "10. sınıf" must use only
   what a 10th grader has seen by that unit.
4. Exam statistics (question counts per topic, difficulty) come from the site's own
   analysis posts. Quote them with a link to the post.

## Where new content goes

| The student is searching for | Build |
| --- | --- |
| A topic explained ("limit konu anlatımı") | Topic page, or improve the existing one |
| Solved questions on a topic ("türev soru çözümü") | Question set on the topic page |
| Question types and traps for one topic ("havuz problemleri soru tipleri") | Soru tipleri page: `lib/soru-tipleri/<slug>.ts`, served at `/soru-tipleri/<slug>` |
| Question types across a whole exam subject ("ayt integral soru tipleri") | Blog post, linking to the soru tipleri pages |
| Study planning, curriculum news, exam analysis | Blog post |

## Open questions for the owner

Add curriculum questions here as they come up, with the date and the answer once given.

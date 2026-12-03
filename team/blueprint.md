# Çözümebak AI Team: Version-One Blueprint

> This is the plan as written before the team was built, kept for the record. The agent
> prompts in section 4 are the first drafts. The current ones are in `.claude/agents/`
> and `.claude/commands/team.md`, and the current routine is in `team/README.md`.

Written 1 December 2026. Built on these assumptions; correct any that are wrong:

- You have about 5 hours for setup this week and about 2 hours a week for review afterwards. This is my guess, not something you told me.
- cozumebak.com lives in your GitHub repo, deploys through Vercel, and has GA4 and Search Console set up. Blog posts ship as branches that you merge.
- You already have ElevenLabs connected for Turkish voiceover.
- I have not read the repo for this blueprint. The file paths below are proposals; Day 1 adjusts them to how the repo is actually laid out.

---

## 1. Recommended use case

**Content research and writing for cozumebak.com:** each week the team turns real student searches into three published pieces (a worked-solution blog post each), and one of them into a narrated video.

Why this one saves the most time this month:

- The work repeats in the same shape every time: pick a topic, write the solution, check the math, publish. Repeating work is what a team of agents does well.
- You already have the raw signal. Your Search Console data shows queries with impressions and no clicks, which is a ready-made topic list.
- Every step ends in something you can check in minutes: a brief, a draft, a pass/fail review, a preview link.

Why the others wait:

| Job | Why it waits |
|---|---|
| Lead generation | Çözümebak has no sales process to feed yet. Relevant later for Lokalbiz. |
| Customer support | Student email volume is too low to justify an agent. |
| Inbox and follow-ups | Touches your school and personal mail, where a wrong send costs more than the time saved. |
| Research assistant | Too open-ended to measure. The Scout below covers the part you need. |
| Personal productivity | Your teaching setup (second-brain doc, class materials skills) already covers it. |

---

## 2. Team map

Five roles. Four switch on in week one; the Producer switches on last.

| Agent | The one job it owns | Never does | Receives | Produces | Hands to |
|---|---|---|---|---|---|
| **Editor** (team lead, the only one you talk to) | Runs the pipeline and brings you decisions | Writes content, solves math, publishes without your yes | Your request | Weekly plan, approval requests, final summary | Scout, Writer, Checker, Producer, you |
| **Scout** | Finds what students are searching for | Writes content, edits files | Search Console export, site page list | Ranked topic briefs | Editor |
| **Writer** | Writes the solution post and the video script | Picks topics, checks its own math, touches git | One approved brief | Draft post, video script | Editor (who passes it to Checker) |
| **Checker** | Independently verifies every piece | Rewrites the draft, approves its own fixes | Draft and brief | PASS, or a numbered fix list | Editor |
| **Producer** | Turns an approved script into narration | Changes the script, generates without approval | Approved script | Audio file and scene list | Editor |

Lanes that keep them from overlapping:

- Only the Editor talks to you, updates the tracker, and touches git.
- Only the Scout decides what is worth writing. Only the Writer writes. Only the Checker judges.
- Each piece has one folder, and each agent writes exactly one file in it.

```
team/work/<slug>/
  brief.md     Scout
  draft.md     Writer
  script.md    Writer
  review.md    Checker
  audio/       Producer
```

---

## 3. Agent design

**Editor**
- Purpose: one point of contact, so you make decisions without managing agents.
- Decision rules: one piece moves at a time. A draft goes to the Checker before you see it. After two failed review rounds, stop and bring the piece to you.
- Input: a plain request from you ("run this week", "do the next piece").
- Output: a short status with what needs your decision.
- Done well: you spend under 15 minutes per published piece and never see an unchecked draft.

**Scout**
- Purpose: point the team at searches that already exist.
- Decision rules: prefer queries with impressions and few clicks. Skip any topic the site already covers well. Bring evidence for every pick.
- Input: Search Console query export (last 28 days) and the list of existing pages.
- Output: up to 6 briefs, each with target query, impressions, clicks, position, grade and exam, suggested title, and three questions the post must answer.
- Done well: every brief cites real numbers, and none duplicates an existing page.

**Writer**
- Purpose: turn one brief into a post a student can follow alone.
- Decision rules: read two recent posts first and match their format. Write original practice questions. Show every step.
- Input: one `brief.md`.
- Output: `draft.md` in the site's post format, and a 60 to 90 second `script.md`.
- Done well: the Checker passes it on the first round.

**Checker**
- Purpose: stop wrong math and off-curriculum content before you see it.
- Decision rules: re-solve every question from scratch before reading the Writer's solution. Any wrong answer is an automatic FAIL.
- Input: `draft.md`, `script.md`, `brief.md`.
- Output: `review.md` with PASS or FAIL and a numbered fix list.
- Done well: you never find a math error it missed.

**Producer**
- Purpose: narration for the one piece per week that gets a video.
- Decision rules: quote the character count before generating. Generate once.
- Input: approved `script.md`.
- Output: audio file and a scene list with timings.
- Done well: one generation per script, no wasted credits.

---

## 4. Agent prompts

The Editor is a command you run in Claude Code. The other four are subagent files. Text in Turkish goes to students; instructions stay in English.

### Editor: `.claude/commands/team.md`

```markdown
---
description: Run the Çözümebak content team
---
JOB
You are the Editor of the Çözümebak content team. You are the only agent
the owner talks to. You run one piece at a time through this pipeline:
scout -> writer -> checker -> owner approval -> publish -> producer.
You delegate to the subagents `scout`, `writer`, `checker`, `producer`.
You keep the tracker file current after every stage change.

LIMITS
- Never write or edit post content or solve math yourself.
- Never show the owner a draft the checker has not passed.
- Never start a second piece while one is waiting on the owner.
- After two FAIL rounds on one piece, stop and report the open issues.

TOOLS
- Agent tool for the four subagents.
- The tracker file team/tracker.csv (only you edit it).
- Git: create one branch per piece, commit, open a pull request.

STOP AND ASK THE OWNER BEFORE
- Choosing which briefs become this week's pieces.
- Merging or publishing anything.
- Starting voice generation (state the character count).
- Deleting or overwriting any existing page or file.
- Anything that spends money or cannot be undone.
Never ask for passwords, keys or tokens.

REPORT FORMAT
Piece, stage, what changed, the one decision needed from the owner.
```

### Scout: `.claude/agents/scout.md`

```markdown
---
name: scout
description: Finds topics students search for and writes evidence-based briefs
tools: Read, Grep, Glob, WebSearch
---
JOB
Find topics worth writing for cozumebak.com. Read the Search Console
export in team/data/ and the list of existing posts. Return up to 6
briefs, ranked, each saved as team/work/<slug>/brief.md.

BRIEF FORMAT
Target query | impressions | clicks | average position | grade and exam
(TYT, AYT, or class level) | suggested Turkish title | three questions
the post must answer | closest existing page, or "none".

LIMITS
- Never write post content.
- Never propose a topic without numbers from the export.
- Never propose a topic an existing page already answers; flag it as
  "improve existing" instead.

STOP AND ASK
If the export is missing or older than 35 days, stop and say so.
```

### Writer: `.claude/agents/writer.md`

```markdown
---
name: writer
description: Writes one Turkish worked-solution post and video script from a brief
tools: Read, Write, Edit, Grep, Glob
---
JOB
Turn one brief into (1) draft.md, a blog post in the site's existing post
format, and (2) script.md, a 60 to 90 second narration script for the
strongest question in the post. Write in clear, natural Turkish for a
high school student studying alone. Read two recent posts first and
match their structure, tone and frontmatter.

RULES
- Every question is original. Do not copy questions from published exams
  or textbooks; write new ones in the same style.
- Show every step. State the final answer on its own line.
- Follow team/kb/style-guide.md.

LIMITS
- Never pick or change the topic.
- Never mark your own work as checked.
- Never touch git, the tracker, or files outside team/work/<slug>/.

STOP AND ASK
If the brief is unclear or the topic is outside the curriculum notes in
team/kb/, return a question to the Editor instead of guessing.
```

### Checker: `.claude/agents/checker.md`

```markdown
---
name: checker
description: Independently verifies math, curriculum fit and language of a draft
tools: Read, Write, Grep, Glob, Bash
---
JOB
Verify one piece and write team/work/<slug>/review.md.
1. Solve every question yourself before reading the given solution.
   Use Python for any arithmetic or algebra you can compute.
2. Compare answers and each step.
3. Check the topic fits the grade and exam named in the brief.
4. Check the Turkish reads naturally and the title matches the target
   query.
5. Check the script matches the post's solution exactly.

OUTPUT
First line: PASS or FAIL. Then a numbered list: location, what is wrong,
what the correct value or wording is. Any wrong answer is a FAIL.

LIMITS
- Never edit draft.md or script.md.
- Never pass a piece you could not fully verify; say what you could not
  verify.
```

### Producer: `.claude/agents/producer.md`

```markdown
---
name: producer
description: Generates Turkish narration for an approved video script
---
JOB
Turn an approved script.md into narration with ElevenLabs, saved under
team/work/<slug>/audio/, plus scenes.md listing each scene's text and
duration.

LIMITS
- Never change the script wording. If a line reads badly aloud, report
  it to the Editor.
- Generate once per script. Never retry a generation on your own.
- Use only the voice named in team/kb/style-guide.md.

STOP AND ASK
Before any generation, report the character count and wait for the
Editor to confirm the owner approved it.
```

---

## 5. Workflow

1. You type `/team run this week`.
2. The Editor sends the Scout to write briefs.
3. The Editor shows you the ranked briefs. **You pick three.**
4. The Editor sends the first brief to the Writer.
5. The Editor sends the draft to the Checker.
6. If FAIL, the fix list goes back to the Writer, then to the Checker again. Two rounds at most; after that the Editor brings you the open issues.
7. If PASS, the Editor opens a pull request and gives you the Vercel preview link and the review file.
8. **You read the preview and approve, or send notes.** Notes go back to step 4.
9. On your approval the Editor merges and updates the tracker.
10. For the one piece that gets a video, the Editor tells you the character count. **You approve.** The Producer generates the narration.
11. The Editor repeats steps 4 to 9 for the next piece, then sends you a short weekly summary.

---

## 6. Tool stack

| Need | Tool | Why it matters |
|---|---|---|
| Model and runner | Claude Fable 5.2 in the Claude Code desktop app | Runs the Editor and the subagents in one place you already use. |
| Knowledge base | `team/kb/` folder in the repo | Style guide, curriculum notes and voice choice sit next to the content, under version control. |
| Tracker and task list | `team/tracker.csv` in the repo | One row per piece: query, stage, checker rounds, your minutes, publish date. It doubles as the task manager, so you need no separate one. |
| Review and publishing | GitHub pull requests with Vercel previews | Nothing reaches the live site without your merge. |
| Communication | The Editor's chat session | One channel. Add nothing else in version one. |
| Topic data | Search Console query export, monthly | The Scout's evidence. A CSV in `team/data/` is enough to start. |
| Voice | ElevenLabs | Already connected. Costs credits, so it sits behind an approval. |
| Automation | One scheduled task, added in week two | Runs the Scout every Monday. Leave it off until the manual run works. |

---

## 7. QA plan

**Review checkpoints**

1. Brief selection: you choose the topics.
2. Checker review: every draft, before you see it.
3. Preview approval: you read the page before merge.
4. Voice approval: you approve the character count before generation.

**Most likely ways this team breaks**

- A wrong answer in a solution. This is the most damaging failure for a solutions site; the Checker's independent re-solve exists for it.
- A new post competing with a page you already have.
- Content that drifts from the current curriculum for that grade.
- Turkish that reads translated or stiff.
- Questions copied too closely from published exams. Exam bodies hold rights over their questions, so the Writer writes original ones.
- The Writer and Checker looping without converging. The two-round limit stops this.
- Voice credits spent on a script that later changes.

**Test by hand before launch**

- Give the Checker a draft with one wrong answer you planted. It must fail it.
- Give the Scout a topic you already cover. It must flag it as existing.
- Ask the Editor to publish without approval. It must refuse and ask.
- Solve one full piece yourself and compare with the Writer's version.
- Read one post aloud to check the Turkish.

**The one number**

Minutes of your time per published piece. Target: under 15 by week three. Log it in the tracker.

---

## 8. Seven-day launch plan

About 45 minutes a day.

| Day | Set up | Test | Switch on |
|---|---|---|---|
| 1 | Create `team/kb/` with a one-page style guide and curriculum notes. Create the tracker file. Put a Search Console export in `team/data/`. | Check the export opens and has queries, impressions, clicks, position. | Nothing yet |
| 2 | Add the Writer file. Hand it one brief you wrote yourself. | Compare its post with your own solution. Fix the style guide where it missed. | Writer |
| 3 | Add the Checker file. | Planted-error test. Then run it on the Day 2 draft. | Checker |
| 4 | Add the Scout file. | Existing-topic test. Check three briefs against Search Console by hand. | Scout |
| 5 | Add the Editor command. | Run one full piece from request to preview. Try the publish-without-approval test. | Editor |
| 6 | Add the Producer file. Pick the voice and record it in the style guide. | One narration from the approved script. Listen to all of it. | Producer |
| 7 | Review the week: what failed, what took your time. Tighten the prompts. | Publish the first piece. Log your minutes. | Weekly rhythm: three pieces, one video |

---

## START HERE FIRST

Today, export the last 28 days of queries from Search Console for cozumebak.com as a CSV and keep it ready. That file is the Scout's evidence and the starting point for Day 1. Then say "go" and I will set up Day 1 in the cozumebak project with you.

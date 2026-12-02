# Çözümebak content team

Working files for the AI content team. Nothing in this folder is served by the site.

| Folder | What lives here | Who writes it |
| --- | --- | --- |
| `kb/` | Style guide and curriculum notes every agent reads first | Owner (agents propose changes, owner approves) |
| `data/` | Search Console exports the Scout reads. CSV files are not committed. | Owner |
| `work/<slug>/` | One folder per piece: `brief.md`, `review.md`, `script.md`. Not committed. | Scout, Checker, Writer |

`tracker.csv` is the team's task list: one row per piece. Only the Editor edits it.
`stage` is one of `brief`, `approved`, `drafting`, `in-review`, `awaiting-owner`,
`published`, `dropped`. `owner_minutes` is the owner's time on that piece, the number
the team is judged by (target: under 15).

The content itself is written straight into the site, on one branch per piece:

- Blog post: `app/blog/<slug>/page.mdx` plus an entry in `lib/blog.ts`
- Topic page: `app/konular/<slug>/page.mdx` plus an entry in `lib/curriculum.ts`
- Question set: `lib/sorular/<slug>.ts`, registered in `lib/sorular/index.ts`

Rules that hold for every agent:

1. Nothing is merged, published, deleted, or paid for without the owner's approval.
2. Every question is re-solved independently by the Checker before the owner sees it.
3. One piece moves through the pipeline at a time.

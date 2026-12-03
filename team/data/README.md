# Search data

The Scout reads Search Console exports from this folder. CSV and ZIP files here are
ignored by git, so the data stays on this computer.

## How to refresh (once a month, about 2 minutes)

1. Open Search Console for cozumebak.com, then Performance, then Search results.
2. Set the date range to the last 28 days.
3. Click Export, then Download CSV. You get a ZIP file.
4. Unzip it and put the queries file here, named `queries-YYYY-MM-DD.csv` with the
   export date.
5. Optional: put the pages file beside it as `pages-YYYY-MM-DD.csv`. The Scout uses
   it as supporting evidence.

The Excel export works too: it holds the same sheets, and the Editor can convert
"Sorgular" and "Sayfa sayısı" to the two CSV files. Search Console lists at most
1,000 queries, so the file covers only part of the site's impressions.

The file must have these columns: query, clicks, impressions, CTR, position.
The Scout stops and reports if the newest file is older than 35 days.

ResearchSat — content intake

Two things to fill:

1) content/tbc.csv
   - One row per pending value. Put the real value in the "resolved_value" column
     and change "status" from "pending" to "resolved".
   - "resolution_type" tells you what kind of answer is wanted:
       text          a short string (e.g. an ABN, a mission name)
       url           a web address
       prose         a sentence to replace or confirm the existing wording
       spec          a specification value (range, volume, temperature...)
       duration      a time span (e.g. "6-8 weeks")
       availability  a status sentence (available / not offered / through partner)
                     use "not_applicable" in status to remove that marker entirely
       yes/no/remove for confirming a list of claims
   - "code_location" tells you (or us) exactly where the value is used.
   - Rows with an empty resolved_value still render as a red marker on the site.

2) content/assets/
   - Drop the files here using the exact "drop_filename" from
     content/assets-manifest.csv. Example: content/assets/micrograph-ground.jpg
   - "target_path" shows where each file will live once wired in.

When both are done, hand back the filled CSV and the assets folder and we will
wire them into the pages (some are value swaps, some are prose edits, some are
image replacements).

Notes:
- cfg01 (SITE.url) drives canonical URLs, Open Graph URLs and sitemap.xml.
- The human-readable checklist on /references (section C) is a summary only; the
  authoritative list is this spreadsheet.

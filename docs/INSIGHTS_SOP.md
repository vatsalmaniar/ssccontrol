# Insights SOP: writing posts that rank and get quoted by AI

For anyone adding a post to `/insights` (SSC staff, or Claude working in this repo).
One post = one markdown file in `content/insights/`. Copy `docs/insight-template.md` to start.

The goal of every post is the same: when an engineer types a question into Google, ChatGPT,
Claude, Perplexity or Gemini, the answer comes from SSC Control and leads to an SSC product page,
tool or quote.

---

## 1. Pick the topic (before writing anything)

We are a **distributor**. We don't try to outrank Mitsubishi or ABB for a product name. We win on
the questions engineers ask *before* and *after* buying.

| Pillar | Share of posts | Examples | Why it works |
|---|---|---|---|
| Selection and sizing guides | 60% | VFD sizing, panel AC heat load, Type-2 coordination, MCB vs MCCB | High intent, links straight into our tools and product pages |
| Troubleshooting and fault codes | 25% | Mitsubishi inverter fault codes, why an MCCB trips | Low competition, searched by people with a problem today |
| Local and commercial | 15% | Where to buy X in Gujarat, lead times, genuine vs grey market | Closest to a purchase |
| News and awards | 20% cap | Principal awards, new brand partnerships | Trust only, near-zero search value |

**Test a topic** with these three questions. All three should be yes:
1. Is it a question a real engineer, buyer or panel builder asks? (Write it down as that question.)
2. Can it link to at least one of our product pages, and ideally a tool?
3. Can our engineers say something specific: a worked example, a real number, a common mistake?

**Cadence: 1 post a day during the build-up** (late Dec 2026 to late Jan 2027, about 30 posts),
**then 2 a week.** Rules that keep daily publishing safe:
- Only publish from a buffer of **at least 5 reviewed drafts**. If the buffer runs out, skip the day;
  never publish an unchecked post to keep a streak.
- One post, one question. Check `/insights` before writing so two posts never answer the same thing.
- Same bar every day: the checker passes, an engineer has read it, the worked example adds up.

## 2. Write it: structure that search engines and AI can lift

AI assistants quote short, self-contained, factual passages. Write so any section could be
copied out on its own and still be right.

1. **Title (H1) = the question or the job**, in the words people search.
   "How to Size a Panel AC: Heat Load Calculation with a Worked Example", not "Cooling Matters".
2. **Opening paragraph answers the question in 2 to 3 sentences.** No scene-setting. The checker
   warns over 70 words.
3. **Key takeaways (`summary`)**: 3 to 5 one-sentence answers, each under 35 words, each true on
   its own. Shown in a box above the article and fed to AI crawlers.
4. **H2 sections phrased as the sub-questions** ("What does E.OC1 mean?", "Type-1 vs Type-2").
   Never use `#` in the body: the title is the only H1.
5. **Use specifics**: numbers with units, standard numbers (IEC 60947-4-1), model and parameter
   numbers (FR-A840-00620, Pr. 9). Specifics are what get cited.
6. **One worked example** with real values, and the numbers must add up.
7. **Tables** for comparisons and ratings (markdown tables are supported).
8. **Common mistakes** section where it fits. It's high-value and rarely written elsewhere.
9. **FAQ (`faq`)**: at least 3 questions people actually ask, answered in under 80 words each.
   Rendered on the page and as FAQ structured data. Don't repeat the takeaways word for word.
10. **End with an action**: the tool, the product page, and `/contact` (for a quote, use
    `/enquiry/?brand=abb&product=ABB+MCCB`, which opens the enquiry form with the brand and product filled in).

Length: guides usually run 800 to 2,000 words. Complete beats long.

## 3. Facts must match the site

- If the post covers something a tool calculates, **use the tool's own data and method**, and
  run the worked example through the tool before publishing. Tools and their data:
  `app/tools/motor-starter/page.jsx` (ABB Type-2 tables), `app/tools/panel-ac/page.jsx`
  (k-values, altitude factors, AC sizes), `app/tools/vfd/page.jsx` (FR-A840 ratings).
- Model numbers, ranges and series must exist in `data/brands/*.js` or `data/products.js`, or in
  the manufacturer's current catalogue.
- Where a value varies by model or series, say so and point to the manual. Don't round a range
  into a single "fact".
- Safety-critical content (live working, earthing, machine safety) must carry the safety note
  and be reviewed by a qualified engineer.

## 4. Trust signals (E-E-A-T)

- **Byline a real engineer**: `author` (full name) and `authorRole` ("Application Engineer,
  Drives"). A team byline is allowed but weaker. Guides without a named author get a warning.
- **`reviewedBy`**: the engineer who checked the technical facts. Required in practice for guides.
- **`updated`**: set it when content materially changes (not for typos). It shows as "Updated"
  on the post and tells search engines and AI the facts are current.
- No invented testimonials, statistics or quotes. If we can't source it, leave it out.

## 5. Links

- `related`: 2 to 5 links. At least one **product page** (`/partners/<brand>/<product>`), plus
  the **tool** where one fits, plus a related guide.
- In the body, link the first natural mention of a product, tool or other guide.
- Internal links are site paths (`/tools/vfd`), never full URLs. The checker rejects broken ones.
- Link out to standards bodies or manufacturer manuals only when it genuinely helps the reader.

## 6. Images: every guide gets a diagram

A wall of text loses readers, and images bring their own traffic: Google Images, bigger cards in
Discover and on LinkedIn, and AI answers that show a picture. But only the right kind helps.

**Use (best first):**
1. **An original diagram of the post's own worked example**: a single-line diagram, a chart of
   the ratings, a heat-balance sketch. It's unique to us, it gets linked and cited, and it
   explains faster than text. Every guide needs one as its `cover`.
2. **Real photos**: our stock, our team, a panel we built, an award. Real beats polished.
3. **Product images** appear automatically: any product page in `related` or linked in the body
   shows as a picture card under "Products in this guide". No work needed.

**Never use:** stock photos of people pointing at screens, AI-generated "engineering" pictures
(they get details wrong and readers notice), or screenshots of manufacturer catalogues.

**How to make a diagram:**
- 800 × 450 (16:9), SVG preferred, otherwise PNG. Light grey background, navy lines, the
  site's existing diagrams in `public/insights/*/` are the style to copy. Text no smaller than
  14 px at that size, so it stays readable on a phone. Put `ssccontrol.com` small in a corner.
- The numbers in the diagram must be the numbers in the post (and the tool).
- Save it as `public/insights/<post-slug>/<what-it-shows>.svg`, e.g. `vfd-duty-ratings.svg`.
  The file name is read by search engines, so describe the content.
- Like a draft post, **don't commit the image until the post is published**: anything in
  `public/` is live on the website.

**Alt text and captions do the SEO and AI work.** Search engines and AI assistants can't read
the picture; they read these:
- `coverAlt` / `alt`: describe what the image shows, **with the key numbers**, in one or two
  sentences. ("The same FR-A840-00470 drive is rated 22 kW at light duty but 18.5 kW at normal
  duty...") Not "diagram" or "image of VFD".
- `coverCaption` / `<figcaption>`: one short sentence a reader sees: the point of the picture.

**In the body**, add a second diagram where it helps a long section, with a figure block:

```html
<figure>
  <img src="/insights/<slug>/<name>.svg" alt="<full description with numbers>" width="800" height="450" loading="lazy" />
  <figcaption>One-sentence point of the picture.</figcaption>
</figure>
```

Leave a blank line before and after the block. Don't use markdown `![]()` images: they have no
caption or size.

**Share image:** every post automatically gets a branded card with its title and byline for
LinkedIn, WhatsApp and X. Nothing to do.

## 7. House rules

- Avoid "clients" and "customers": say "businesses", "plants", "the industries we serve", "OEMs
  and panel builders".
- No em dashes: use commas, colons or full stops.
- Never name the website's design inspiration in copy, code or commits.
- Indian English (colour, metres, programme) and Indian context: 415 V, Gujarat ambient
  temperatures, IS/IEC standards.
- Be plain and practical. No hype ("cutting-edge", "world-class", "revolutionary").

## 8. Frontmatter reference

| Field | Required | Notes |
|---|---|---|
| `title` | yes | The H1. Question or task phrasing. |
| `metaTitle` | yes | 60 characters or less. " \| SSC Control" is added automatically. |
| `date` | yes | `YYYY-MM-DD`, first publication. |
| `updated` | no | `YYYY-MM-DD`, last material revision. |
| `draft` | no | `true` = visible on localhost only, left out of production. |
| `category` | yes | `Technical Guides`, `Project Stories`, `News & Awards`, `Partner Updates` or `Company`. |
| `author` / `authorRole` | yes / guides | Named engineer and job title. |
| `reviewedBy` | guides | Engineer who checked the facts. |
| `excerpt` | yes | 120 to 160 characters. The meta description and card text. |
| `summary` | guides | 3 to 5 key takeaways. |
| `faq` | guides | 3 or more `q` / `a` pairs. |
| `tags` | yes | 3 to 8. |
| `cover` | guides | Lead diagram or photo, `public/insights/<slug>/...`. Shown on the post and its card. |
| `coverAlt` | with cover | What the image shows, with the key numbers. |
| `coverCaption` | no | One visible sentence under the image (falls back to `coverAlt`). |
| `related` | yes | `label` + `href` site paths. |
| `featured` | no | Pins the post at the top of `/insights`. |

The **file name is the URL**: `vfd-sizing-guide.md` → `/insights/vfd-sizing-guide/`. Use 3 to 7
lowercase keyword words. **Never rename a published post**: that breaks its URL and its rankings.

## 9. Publish checklist

1. Write the file with `draft: true`. **Don't commit it yet:** the GitHub repo is public, so a
   committed draft can be read there before it is reviewed. Drafts stay on your machine until step 7.
2. `npm run check:insights content/insights/<file>.md`: fix every ERROR, and each WARN unless
   there's a reason not to.
3. `npm run dev` and read it at `http://localhost:3000/insights/<slug>/` on desktop and phone.
   Check the key takeaways, tables, FAQ and links.
4. Run the worked example through the matching tool.
5. Named engineer review. Add their name to `reviewedBy`.
6. Remove `draft: true`, set `date` to the publish day, run the check again.
7. Commit the file and push to `main` (Vercel deploys). Nothing else needs touching: the listing, sitemap,
   `/llms.txt`, `/llms-full.txt` and structured data all update automatically.
8. After it's live: run `npm run indexnow -- /insights/<slug>/` (tells Bing, which also feeds
   ChatGPT search and Copilot), request indexing for the URL in Google Search Console, and share
   it on LinkedIn.

## 10. What the site does automatically (don't do by hand)

- Article structured data (`TechArticle` for guides, `NewsArticle` for news), linked to the
  company entity, with author, reviewer and dates.
- FAQ structured data from `faq`, breadcrumbs, canonical URL, Open Graph and Twitter cards.
- Sitemap entry with the post date.
- The post's title, takeaways and FAQ in `/llms-full.txt` and its link in `/llms.txt`, for AI
  assistants.

## 11. Keep posts alive

- Every 6 months, re-read guides that touch prices, models or standards. Update and set `updated`.
- When a product range changes (a new series, a discontinued model), update the guides that
  mention it in the same change.
- In Search Console, look for queries where a post shows but isn't clicked. Rewrite that post's
  `metaTitle` and `excerpt`, or add a section answering the query.

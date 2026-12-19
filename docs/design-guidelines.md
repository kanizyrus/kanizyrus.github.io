# Designing Kaniz.Dev

Start a redesign with the writing already occupying the page. The repository supplies the words, dates, links, chapter order and approved artwork. A mockup can suggest where a ledger drawing sits beside the Pymlo story. Its one-line caption provides no authority to shorten that story.

## From source to layout

1. Identify the revision being redesigned, including any content draft the work depends on. List the source template, data and Markdown files for each affected route. Compare against this revision throughout the change.
2. Build the first prototype in HTML with the complete source content. Use the existing Eleventy templates where possible. Let sections grow with the prose. Use image sketches only for illustration, composition or art direction.
3. Keep every authored heading, paragraph, list, quotation, caption, inline link and chapter anchor during a visual change. Moving text into another template or data file is fine if readers can still find it in the same place on the rendered page. An excerpt is appropriate on a listing; its destination carries the complete piece. Any deliberate cut or rewrite belongs in an explicitly identified editorial change.
4. Try the longest essay title, the longest About chapter and the empty reading list. Look at the resulting pages on a narrow phone and a wide desktop before adjusting the layout.

## The shared visual language

Use warm ivory paper (#fff7eb), espresso ink (#321d1b), plum links and labels, amber active-navigation underlines, and fine rules between sections. Use the shared stylesheet for palette and spacing. Set display headings and long-form prose in the editorial serif; use sans-serif for navigation, controls and metadata. Give long paragraphs a reading measure of roughly 60–70 characters. A headline may span a wider grid than its body.

The crowned kaniz. wordmark links home. The primary destinations are Writing, Projects and About. Essays and saved reading belong to Writing; project details belong to Projects. Keep the shared masthead, focus indicators and footer across these routes. Night appearance is an essay-reader preference. About stays on ivory.

Use the approved Kaniz and Bangbong portrait across screen sizes. Bangbong reading, tinkering or sleeping can identify a section. Commission an illustration when it helps tell a particular story. Keep titles, captions, controls and diagram labels as selectable HTML. Decorative art gets empty alternative text or is hidden from assistive technology. Give an informative illustration a description that conveys its point.

## Page patterns

| Page | Content and layout |
| --- | --- |
| Home | Introduce Kaniz beside the portrait. Follow with the three latest essays, selected projects and a personal introduction. Use real collection metadata. |
| Writing and saved reading | Use illustrated essay cards with title, excerpt and reading metadata. Keep filters on Writing and show only the visitor’s bookmarks in saved reading. Give an empty list a route back to Writing. |
| Essay | Render the entire Markdown body, including lists, code, links and quotations. Put save and appearance controls near the title. Keep art outside the reading column when space allows. |
| Projects and project detail | Use the project data for the index and detail pages. Give the summary, contribution, reflection and related essays room to vary in length. Avoid inventing outcomes to fill a diagram. |
| About | Keep the whole biography open in document order. Use a chapter index and illustrations to help readers move through it. |
| 404 | Use a short explanation, a return link and an optional Bangbong spot illustration. |

## Worked example — About

Use `src/about.njk` at the chosen content revision as the inventory. Preserve the portrait introduction, values, biography and closing links. The following are layout slots, not replacement copy.

| Source content | Desktop treatment | Narrow-screen treatment |
| --- | --- | --- |
| Introduction and values | Portrait beside the introduction, followed by the three illustrated values | Intro, portrait, then values in reading order |
| Beginnings, embedded systems and Pymlo | Chapter links above the story. Place the circuit-board or ledger illustration beside a natural paragraph break. Give Pymlo its own space when its paragraphs outgrow a spread. | Stack chapters; keep ledger captions with their image |
| Leadership and AI | Set each chapter in a comfortable prose column. A release sequence or laptop illustration can occupy the margin. | Move the figure between paragraphs; allow headings to wrap |
| Outside work and Why I write | Introduce the interests with the illustrated shelf. Follow with the full personal passages, writing chapter and existing links. | Keep each interest readable in sequence and the ending reachable by scrolling |

Keep the six chapter targets: `#beginnings`, `#pymlo`, `#teams`, `#ai`, `#after-work` and `#writing`. Preserve subordinate headings such as “Starting close to the metal” even when the chapter index uses shorter labels. Avoid fixed-height prose boxes, line clamps and collapsed biography sections. When a spread feels crowded, move the art or add vertical space.

## Review a visual change

Build the baseline and candidate with Eleventy. For each changed route, extract the ordered headings and authored text blocks from the main content of both builds. Normalize whitespace, then compare the actual text and inline link destinations. Equal paragraph counts alone can hide a replaced paragraph. If an approved content change accompanies the design, account for that specific difference in review. Check chapter fragments against rendered IDs.

Read the candidate at approximately 390 px and 1440 px. Confirm that all prose is visible, figures do not cover text, and the keyboard reaches navigation and chapter links. On About, repeat with the essay reader previously set to Night. In the pull request, report the routes and viewports checked, any intentional copy changes, and anything that could not be verified.

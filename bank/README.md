# The question bank

`satlab-questions.json` is the team's export: one array, one object per question.

| Field | Meaning |
|---|---|
| `id` | Unique, e.g. `SL-CIAD-20261213-1`. Shown in question reports. |
| `topic_initials` | The skill code (`WIC`, `LF`, …). The list is at the top of `tools/build_bank.js`. |
| `difficulty` | `Easy`, `Medium`, `Hard` or `Extremely Hard`. |
| `passage` | Text above the question. `[TABLE]` marks where `table` goes, `[UNDERLINED: …]` the underlined part, `[BLANK]` a blank. |
| `table` | Rows of cells; the first row is the header. |
| `figure` | A figure described in words (shown as text; there are no pictures yet). |
| `stem` | The question. |
| `response_type` | `mcq` (with `choices` A–D and `answer` = a letter) or `spr` (free response, with `accepted_answers`). |
| `explanation`, `why_wrong`, `method` | Shown after the answer. |

## Changing questions

1. Replace or edit `satlab-questions.json`.
2. `node tools/build_bank.js` rebuilds `questionbank.js`, `drillbank.js`, `rw/`, `math_modules.js`, `math_text.js`, `math_explain.js`.
3. `node tools/build_recall.js` rebuilds Active Recall.
4. If `bank/build-report.json` shows new drill set sizes (`drillSizes`, `mathDrillSizes`), copy them into `DRILL_TOPICS` in `index.html`.
5. Raise the `?v=` number on the question files' script tags so browsers fetch the new ones.

`build-report.json` lists what the build repaired and what it left out (and why).

`corrections.json` lists questions to leave out, each with its reason (questions found faulty in a check). Add an id there, or fix the question in the export and take its id out.

The number of practice tests is set in `tools/build_bank.js` (`RW_TESTS`, `MATH_TESTS`) and in the two lists in `index.html`.
Questions that are in no practice test are still used by Topical Drills, the Hard Question Bank and full tests.

Desmos Dojo is separate: its 62 questions are in `dojobank.js` (with pictures in `math_img/`), and `desmosdojo.js` holds the method and steps for each. `math.html` loads `dojobank.js` only for a Dojo set, so they appear nowhere else.

# Question schema

A cell file is a **pure JSON array** (no comments, no trailing commas) of exactly 100 question objects.

```json
{
  "id": "ds-java-easy-001",
  "language": "java",
  "difficulty": "easy",
  "kind": "technical",
  "topic": "Hash Maps & Sets",
  "title": "Dedupe slows down on big lists",
  "question": "para1\n\npara2\n\npara3\n\npara4\n\npara5",
  "code": { "file": "Dedupe.java", "lang": "java", "text": "..." },
  "options": ["...", "...", "...", "..."],
  "correctIndex": 0,
  "explanation": "...",
  "optionNotes": ["", "why B fails", "why C fails", "why D fails"],
  "takeaway": "..."
}
```

| Field | Rule |
|---|---|
| `id` | `<bankKey>-<tier>-<NNN>`. bankKey is `<prefix>-<language>` for Data Structures and Algorithms (`ds-java`, `algo-python`) and `<prefix>` elsewhere (`db`, `math`). NNN is 3 digits and continues across chunks: chunk 1 is 001-100, chunk 2 is 101-200, and so on (only Math has more than one chunk per tier). Unique in the whole app. |
| `language` | `java`, `c` or `python` in Data Structures and Algorithms (must equal the bank). **Omit** in every other segment. |
| `difficulty` | `easy`, `medium`, `hard`, `superhard` or `killer`. Must equal the tier of the file name. |
| `kind` | `technical`, `theoretical` or `scenario`. Per cell: 34, 33, 33. |
| `topic` | Exactly one of the topic keys in the segment `data.js`. Used for analytics (strengths and focus areas), so spelling must match. |
| `title` | 2-9 words (aim 3-7), no question mark, unique in the bank. |
| `question` | Exactly 5 paragraphs separated by `\n\n`. 50-140 words allowed, aim 60-120. The last paragraph ends with `?`. No labels, no bullets. |
| `code` | `null`, or `{ "file": "name.ext", "lang": "java", "text": "..." }`. `lang` is a lowercase tag (`java`, `c`, `python`, `sql`, `text`, `json`, `yaml`, `http`, `js`, `go`). In language banks `lang` must equal the bank language. `text` uses `\n` for new lines and stays under about 15 lines (the app scrolls long lines sideways). Whether technical questions must carry code is set by `code.technical` in the segment spec. |
| `options` | Exactly 4 distinct strings of 5-45 words (aim 8-30). |
| `correctIndex` | Integer 0-3. At most 40 per slot in a cell. |
| `explanation` | 15+ words (aim 2-4 sentences). Inline code in backticks. `~~text~~` renders as strikethrough. |
| `optionNotes` | Exactly 4 strings. `""` at `correctIndex`. 4+ words for every other entry. |
| `takeaway` | One memorable line, 4+ words. |

The app itself reads `id difficulty question options correctIndex explanation language optionNotes takeaway code title topic` and ignores `kind`;
`kind` is kept in the data for balance checks and future filters.

Forbidden in all text: em dashes, en dashes, emojis, Oxford commas, LaTeX, markdown headings.
The checker (`scripts/check-cell.js`) enforces the schema and most style rules. Passing it is necessary, not sufficient: see QUALITY-CHECKLIST.md.

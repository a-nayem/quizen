# Gold examples

These four pass the format rules. Copy the shape and the quality, never the content. Each is one element of the JSON array in a cell file. All four are `easy` tier; harder tiers need subtler flaws, tighter limits and more tempting wrong options.

## Data Structures, Java bank, technical (code in the bank language, behavior verified by running it)

```json
{
  "id": "ds-java-easy-001",
  "language": "java",
  "difficulty": "easy",
  "kind": "technical",
  "topic": "Hash Maps & Sets",
  "title": "Dedupe slows down on big lists",
  "question": "An AI assistant wrote a Java method that removes duplicate user ids from a list while keeping the first-seen order. It passes all three sample tests you ran.\n\nOn a production list of two million ids it runs for over a minute, yet on ten thousand ids it finishes instantly, so the code looks both correct and fast.\n\nThe ids are unsorted, their order must be preserved and memory can hold one extra set of ids.\n\nOne reviewer blames the `contains` call inside the loop. Another says the loop is fine and the JVM only needs a bigger heap. A third wants to sort the list first and drop neighbors.\n\nWhich diagnosis would you defend in the review?",
  "code": {
    "file": "Dedupe.java",
    "lang": "java",
    "text": "List<Integer> dedupe(List<Integer> ids) {\n    List<Integer> out = new ArrayList<>();\n    for (int id : ids) {\n        if (!out.contains(id)) out.add(id);\n    }\n    return out;\n}"
  },
  "options": [
    "`contains` on an ArrayList scans linearly, so the loop is quadratic. Track seen ids in a HashSet and keep the list only for order.",
    "The algorithm is fine. Two million Integer objects simply need a larger heap, so raise -Xmx.",
    "Sort the list first so duplicates sit together. Sorting is O(n log n) and removes the repeated lookups.",
    "Replace ArrayList with LinkedList because appending to a linked list is cheaper than growing an array."
  ],
  "correctIndex": 0,
  "explanation": "`ArrayList.contains` is a linear scan, so n lookups cost O(n^2), which is invisible at ten thousand items and fatal at two million. A `HashSet` gives expected O(1) membership while the output list preserves first-seen order.",
  "optionNotes": [
    "",
    "Memory is not the bottleneck here. The time grows quadratically, not the heap.",
    "Sorting destroys the required first-seen order, so it breaks the contract.",
    "Appends were never the slow part. LinkedList.contains is also linear."
  ],
  "takeaway": "Membership tests inside a loop decide the complexity. Use a hash set, not a list scan."
}
```

## System Design, technical (numbers in a text block, arithmetic verified: 6e9 x 500 B = 3 TB)

```json
{
  "id": "sysd-easy-001",
  "difficulty": "easy",
  "kind": "technical",
  "topic": "Capacity Estimation",
  "title": "Storage estimate off by ten times",
  "question": "A design assistant sized the storage for a URL shortener and told the team to budget 30 TB for five years. The team lead thinks the number looks heavy for such a small record.\n\nThe service creates 100 million links a month and each stored record is about 500 bytes, which does not feel like tens of terabytes.\n\nThe retention is five years with no deletes and one copy of the data before replication.\n\nOne reviewer trusts the 30 TB because storage is cheap anyway. Another suspects an arithmetic slip in the multiplication. A third says the estimate must also include read traffic bytes.\n\nWhich position would you defend before ordering hardware?",
  "code": {
    "file": "estimate.txt",
    "lang": "text",
    "text": "links per month   = 100,000,000\nmonths            = 60\nrecords           = 6,000,000,000\nbytes per record  = 500\nstorage           = 6e9 * 500 = 30 TB"
  },
  "options": [
    "The multiplication is wrong: 6 billion records at 500 bytes is 3 TB before replication, so the budget is ten times too high.",
    "The 30 TB is fine because over-provisioning storage is cheap and avoids a later migration.",
    "The estimate must add the bytes served to readers, which is why the real number is far above 3 TB.",
    "The record size is the error: 500 bytes should be 5 KB with metadata, so 30 TB is about right."
  ],
  "correctIndex": 0,
  "explanation": "6 billion records times 500 bytes is 3 trillion bytes, which is 3 TB. The assistant slipped a factor of ten. Replication would multiply 3 TB by the copy count, not by ten, and read traffic does not add stored bytes.",
  "optionNotes": [
    "",
    "Cheap storage does not excuse a wrong estimate, and ten times the budget hides the real size.",
    "Served bytes are bandwidth, not stored data, so they do not change the storage total.",
    "Nothing in the limits says the record is 5 KB, so this invents a number to fit the answer."
  ],
  "takeaway": "Redo the arithmetic with units before trusting any capacity number."
}
```

## Negotiation, scenario (no code, a soft segment)

```json
{
  "id": "neg-easy-001",
  "difficulty": "easy",
  "kind": "scenario",
  "topic": "Anchoring & First Offers",
  "title": "Recruiter asks for your number first",
  "question": "A recruiter calls about a backend role and asks what salary you expect before sharing any range. You have researched the market but you do not know their budget.\n\nIf you name a number too low you may lock in less than they planned to pay, yet refusing to answer may make you look difficult.\n\nYou have no competing offer yet and the first call is only a screening step, but the recruiter says the number decides whether you move on.\n\nOne friend says to give your honest target at once. Another says to deflect and ask for their range first. A third says to name a very high figure so they can only come down.\n\nWhich move would you defend?",
  "code": null,
  "options": [
    "Say you want to understand the role first and ask for their budget range, then respond with a researched range if they still insist.",
    "Give your exact current salary and expected raise so they see you are transparent and fair.",
    "Name a figure well above market so every later concession still lands above your real target.",
    "Refuse to discuss pay at all until you hold a written offer, even if the recruiter ends the process."
  ],
  "correctIndex": 0,
  "explanation": "With no information about their budget, asking for their range first avoids anchoring too low while staying cooperative. If pressed, a researched range anchored near the top of your market data keeps you credible. Extreme anchors and flat refusals both risk ending the talk.",
  "optionNotes": [
    "",
    "Your current pay anchors the talk to your past, not to the market value of the new role.",
    "An unsupported extreme number can look unserious and may end the process before any trade.",
    "A flat refusal can stall the screening step and costs you the chance to learn their range."
  ],
  "takeaway": "Learn their range first. If pressed, answer with a researched range, not a single low number."
}
```

## Mathematics, technical (worked computation in plain unicode text, verified: A(0,1) = (1,4))

```json
{
  "id": "math-easy-001",
  "difficulty": "easy",
  "kind": "technical",
  "topic": "Eigenvalues & Eigenvectors",
  "title": "Repeated eigenvalue claimed diagonalizable",
  "question": "A tutoring bot reports that the matrix below has eigenvalue 4 twice and concludes it is diagonalizable with eigenvectors (1,0) and (0,1).\n\nThe conclusion looks neat, but multiplying the matrix by (0,1) does not return a multiple of (0,1).\n\nThe matrix is a real 2 by 2 matrix and a diagonalizable one needs two linearly independent eigenvectors.\n\nOne reviewer accepts the claim because a repeated eigenvalue always gives a full eigenspace. Another says the matrix has no eigenvectors at all. A third says only one independent eigenvector exists.\n\nWhich position would you defend?",
  "code": {
    "file": "work.txt",
    "lang": "text",
    "text": "A = [[4, 1],\n     [0, 4]]\ncharacteristic polynomial: (4 - λ)² = 0  ->  λ = 4 (twice)\nclaimed eigenvectors: (1, 0) and (0, 1)"
  },
  "options": [
    "Only (1,0) is an eigenvector direction, so the eigenspace has dimension 1 and the matrix is not diagonalizable.",
    "The claim holds because the algebraic multiplicity of 4 is 2, so the eigenspace must also be 2-dimensional.",
    "The matrix has no real eigenvectors because the eigenvalue is repeated.",
    "Every vector is an eigenvector of A because both eigenvalues are equal."
  ],
  "correctIndex": 0,
  "explanation": "Solving (A - 4I)v = 0 gives v2 = 0, so only multiples of (1,0) qualify. Algebraic multiplicity 2 with geometric multiplicity 1 means A is defective and cannot be diagonalized. Applying A to (0,1) gives (1,4), which is not a multiple of (0,1).",
  "optionNotes": [
    "",
    "A repeated eigenvalue does not guarantee a full eigenspace. Geometric multiplicity can be smaller.",
    "An eigenvector exists for every eigenvalue, so repeated roots do not remove them.",
    "That would only hold for a multiple of the identity matrix, and A has a nonzero off-diagonal entry."
  ],
  "takeaway": "Check geometric multiplicity, not only repeated roots, before calling a matrix diagonalizable."
}
```

## What to notice
- The five paragraphs: context, confusion, limits, possibilities, your call. Each is one or two sentences.
- The limits paragraph contains the facts that decide the answer. Without it the question has two right answers.
- Every wrong option is something a real person would argue. None is silly.
- The correct option is not the longest and its position varies across a cell.
- `optionNotes` has "" at the correct index and a reason for each wrong one.
- Soft segments (negotiation, self-control, philosophy, psychology) still use the five beats. They audit a plan or a claim instead of code.

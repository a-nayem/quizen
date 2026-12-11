/**
 * SEGMENT SPEC: Mathematics  (app segment id "math")
 *
 * Output: src/data/segments/parts/math-<tier>-<chunk>.json   one cell = 100 questions
 * Banks: ONE bank x 5 tiers x 400 = 2000 questions (4 chunks of 100 per tier). No `language` field.
 * Cell ids look like math-easy-001 .. math-easy-100 (chunk 2 continues at 101, up to 400).
 * Read vault/03-questions/FORMAT.md first. This file only states what is specific to this segment.
 */
module.exports = {
  id: 'math',
  prefix: 'math',
  name: 'Mathematics',
  file: 'src/data/segments/math.js',
  languages: null,
  perTier: 400,
  seconds: 60,
  code: {
    "technical": "optional",
    "note": "Technical questions are worked-computation audits: a claimed derivation, a matrix calculation, a limit, an integral or a trig simplification shown in `code` (file \"work.txt\", lang \"text\", plain unicode math such as ², √, ∫, π, θ, ≥; NO LaTeX). Otherwise null. EVERY numeric or symbolic claim must be verified with python3 (sympy and numpy) before it appears. A wrong answer key is worse than no question."
  },
  kindGuide: {
    "technical": "An audit of a worked computation: spot the step that is wrong, say what the correct value is, or judge a shortcut. The numbers are in the question or in `code`.",
    "theoretical": "Why a statement holds: definitions, invariants under transformation, when a theorem applies, what changes in n dimensions, convergence conditions.",
    "scenario": "Math applied to a concrete setting: 3D rotation in graphics, PCA on data, gradient step in training, signal as a sum of sines, counting arrangements, probability of an event."
  },
  tierGuide: {
    "easy": "One concept, one clear slip (sign error, wrong identity, treating a matrix product as commutative).",
    "medium": "Two ideas interact: chain rule plus trig identity, eigenvalues plus trace and determinant.",
    "hard": "A real trade-off or multi-step argument: choose the right technique under constraints, spot a hidden domain restriction.",
    "superhard": "Subtle conditions: conditional convergence, non-diagonalizable matrices, improper integral behavior, angle quadrant ambiguity.",
    "killer": "Several approaches look valid; only a precise reading of the conditions and a careful computation decide."
  },
  contentNotes: [
    "This is the flagship bank: 400 questions per tier (4 chunks per tier), 2000 total. Chunks of the same tier must not repeat ideas: chunk 2 continues where chunk 1 stopped, so read existing chunks first.",
    "Plain text math only, unicode symbols allowed, no LaTeX, no images.",
    "The five-beat format still applies: the player audits a claim, a solution or a shortcut, not a bare \"compute X\". Numbers must be small enough to follow in 60 seconds.",
    "Verify every number with sympy or numpy and keep the verification script out of the repo."
  ],
  topics: {
    "Vectors & Vector Spaces": ["span, basis, linear independence", "dimension", "subspaces"],
    "Matrix Operations & Inverses": ["non-commutativity", "transpose and inverse rules", "singular matrices"],
    "Systems of Equations & Gaussian Elimination": ["row operations", "rank and consistency", "free variables"],
    "Determinants & Invertibility": ["geometric meaning", "row operations effect", "zero determinant"],
    "Eigenvalues & Eigenvectors": ["characteristic polynomial", "trace and determinant", "diagonalization", "non-diagonalizable cases"],
    "Linear Transformations & Change of Basis": ["matrix of a transformation", "composition order", "similarity"],
    "Orthogonality, Projections & Least Squares": ["Gram-Schmidt", "projection matrix", "normal equations"],
    "SVD, PCA & Matrix Factorizations": ["singular values", "rank approximation", "PCA as eigenproblem"],
    "Limits & Continuity": ["one-sided limits", "squeeze theorem", "indeterminate forms", "L Hopital conditions"],
    "Derivatives & Differentiation Rules": ["product, quotient, chain rule", "implicit differentiation", "derivative of inverse"],
    "Applications of Derivatives & Optimization": ["critical points", "second derivative test", "related rates", "mean value theorem"],
    "Integrals & Fundamental Theorem": ["definite vs indefinite", "area vs signed area", "substitution"],
    "Techniques of Integration": ["parts", "partial fractions", "trig substitution", "improper integrals"],
    "Sequences, Series & Convergence": ["ratio and comparison tests", "geometric and harmonic series", "Taylor series and remainder", "conditional convergence"],
    "Multivariable Calculus": ["gradient", "partial derivatives", "Jacobian", "Hessian and saddle points", "double integrals"],
    "Differential Equations Basics": ["separable", "linear first order", "exponential growth and decay", "equilibria"],
    "Trigonometry: Unit Circle & Radians": ["quadrants and signs", "radian conversion", "reference angles"],
    "Sine, Cosine & Tangent: Graphs and Ranges": ["period and amplitude", "phase shift", "tangent asymptotes"],
    "Trigonometric Identities": ["Pythagorean identity", "double and half angle", "sum and difference", "product to sum"],
    "Inverse Trigonometric Functions": ["domain and range restrictions", "principal values", "composition identities"],
    "Laws of Sines & Cosines, Triangle Problems": ["ambiguous case", "area formulas", "vector triangle problems"],
    "Solving Trigonometric Equations": ["general solutions", "extraneous roots", "squaring pitfalls"],
    "Complex Numbers & Euler Form": ["polar form", "De Moivre", "roots of unity", "Euler identity"],
    "Multidimensional Algebra & Rotations": ["2D and 3D rotation matrices", "composition of rotations", "tensor shapes", "cross and dot product"],
    "Counting & Combinatorics": ["permutations vs combinations", "stars and bars", "inclusion-exclusion", "pigeonhole"],
    "Probability & Expected Value": ["conditional probability", "Bayes", "linearity of expectation", "independence traps"],
    "Proof Techniques & Logic of Math": ["induction", "contradiction", "counterexamples", "necessary vs sufficient"],
  },
  sources: [
    "MIT OpenCourseWare 18.06 (linear algebra) and 18.01/18.02 (calculus)",
    "Paul Dawkins notes",
    "3Blue1Brown intuition",
    "Khan Academy exercise patterns",
    "Math StackExchange common mistakes",
    "Reddit r/learnmath r/math"
  ],
  avoid: [
    "bare compute-this questions",
    "unverified numbers",
    "LaTeX or images",
    "trick questions that depend on ambiguous notation"
  ],
};

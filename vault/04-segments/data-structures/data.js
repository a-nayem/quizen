/**
 * SEGMENT SPEC: Data Structures  (app segment id "data-structures")
 *
 * Output files: src/data/segments/parts/ds-<java|c|python>-<tier>-1.json  (one cell = 100 questions)
 * Banks: THREE language banks (java, c, python) x 5 tiers x 100 = 1500 questions. Every question sets `language`.
 * Cell ids look like ds-java-easy-001 .. ds-java-easy-100.
 * Read vault/03-questions/FORMAT.md first. This file only says what is specific to this segment.
 */
module.exports = {
  id: 'data-structures',
  prefix: 'ds',
  name: 'Data Structures',
  file: 'src/data/segments/dataStructures.js',
  languages: ['java', 'c', 'python'],
  perTier: 100,
  seconds: 60,
  code: {
    technical: 'required',
    note: 'Technical questions carry a 3-15 line snippet in the bank language (code.lang = the bank language). Run it (java/javac, gcc with -fsanitize=address,undefined, python3) before claiming any behavior. Scenario questions carry a snippet in about half of the cases. Theoretical: code is null.',
  },
  kindGuide: {
    technical: 'A concrete snippet plus a concrete behavior: complexity, off-by-one, aliasing, overflow, iterator invalidation, recursion depth, a language-runtime detail.',
    theoretical: 'Invariants, proofs, why an approach is correct, lower bounds, complexity classes, amortization, correctness arguments.',
    scenario: 'A realistic situation (production incident, interview debate, review of an AI-generated patch, scaling event, memory budget, team disagreement) judged against real constraints.',
  },
  languageFlavor: {
    java: 'ArrayList vs LinkedList, HashMap treeification, int overflow, autoboxing and Integer cache, fail-fast iterators, StackOverflowError, String immutability, equals/hashCode contracts.',
    c: 'pointers and arrays, malloc/free, realloc, struct padding, integer promotion and overflow, undefined behavior, stack size, qsort comparator pitfalls, off-by-one in buffers.',
    python: 'list vs deque, dict ordering, mutable defaults, recursion limit, slicing cost, heapq min-heap only, big ints, generators, sorted stability, copy vs deepcopy.',
  },
  sources: ['LeetCode (problem patterns only)', 'NeetCode 150 and roadmap', 'classic algorithms and data structures courses', 'Reddit r/learnprogramming r/cscareerquestions r/leetcode debates', 'language documentation for runtime behavior'],
  avoid: ['copying any problem statement, test case or editorial text', 'asking the player to write code', 'bare complexity answers without reasoning', 'wrong options that are silly'],
  topics: {
    "Arrays & Dynamic Arrays": ["Two Sum", "Product of Array Except Self", "Rotate Array", "Move Zeroes", "amortized resize of dynamic arrays"],
    "Two Pointers": ["Container With Most Water", "3Sum", "Trapping Rain Water", "Remove Duplicates from Sorted Array"],
    "Sliding Window": ["Longest Substring Without Repeating Characters", "Minimum Window Substring", "Sliding Window Maximum", "Permutation in String"],
    "Prefix Sums & Ranges": ["Subarray Sum Equals K", "Range Sum Query", "Contiguous Array", "difference arrays"],
    "Strings": ["Valid Anagram", "Group Anagrams", "Longest Palindromic Substring", "string immutability and concatenation cost"],
    "Hash Maps & Sets": ["Two Sum", "Longest Consecutive Sequence", "Top K Frequent Elements", "collision handling, load factor, rehash, hash of mutable keys"],
    "Linked Lists": ["Reverse Linked List", "Linked List Cycle", "Merge Two Sorted Lists", "Reorder List", "LRU-style pointer surgery"],
    "Stacks": ["Valid Parentheses", "Min Stack", "Evaluate Reverse Polish Notation", "Daily Temperatures"],
    "Monotonic Stack": ["Largest Rectangle in Histogram", "Next Greater Element", "Car Fleet", "Online Stock Span"],
    "Queues & Deques": ["Implement Queue using Stacks", "Design Circular Queue", "Sliding Window Maximum with deque", "ring buffers"],
    "Heaps & Priority Queues": ["Kth Largest Element", "Merge K Sorted Lists", "Find Median from Data Stream", "Task Scheduler", "heap vs sorting for top-k"],
    "Binary Trees": ["Invert Binary Tree", "Maximum Depth", "Lowest Common Ancestor", "Serialize and Deserialize", "traversal orders and recursion depth"],
    "Binary Search Trees": ["Validate BST", "Kth Smallest in BST", "Delete Node in BST", "degeneration on sorted input"],
    "Balanced Trees (AVL, Red-Black, B-Tree)": ["rotation invariants", "why databases use B-trees", "treeified buckets", "height guarantees"],
    "Tries": ["Implement Trie", "Word Search II", "Design Add and Search Words", "autocomplete memory cost"],
    "Graph Representation": ["adjacency list vs matrix", "Clone Graph", "Number of Islands", "dense vs sparse memory"],
    "Union-Find (DSU)": ["Number of Connected Components", "Redundant Connection", "Accounts Merge", "path compression and union by rank"],
    "Segment Trees & Fenwick Trees": ["Range Sum Query Mutable", "Count of Smaller Numbers After Self", "lazy propagation", "BIT indexing"],
    "Intervals": ["Merge Intervals", "Insert Interval", "Meeting Rooms II", "Non-overlapping Intervals"],
    "Matrices & Grids": ["Spiral Matrix", "Rotate Image", "Set Matrix Zeroes", "row-major vs column-major cache behavior"],
    "Cache & Design Structures": ["LRU Cache", "LFU Cache", "Time Based Key-Value Store", "Design Twitter feed", "O(1) get and put"],
    "Sets, Ordering & Sorted Containers": ["TreeMap or sorted container usage", "Insert Delete GetRandom O(1)", "My Calendar", "ordered vs hashed trade-offs"],
    "Bit Manipulation": ["Single Number", "Number of 1 Bits", "Counting Bits", "bitsets as compact sets"],
    "Amortized Analysis": ["dynamic array growth factor", "two-stack queue", "rehash cost", "splay-style reasoning"],
    "Memory Layout & Pointers": ["cache locality", "array of structs vs struct of arrays", "pointer chasing", "padding and alignment"],
    "Iterators, Mutation & Aliasing": ["modifying a collection while iterating", "shallow vs deep copy", "shared references", "mutable default arguments"],
    "Concurrency-Aware Structures": ["thread-safe maps and queues", "lock contention", "producer-consumer buffers", "visibility of shared state"],
    "Probabilistic & Specialized Structures": ["Bloom filters", "skip lists", "count-min sketch", "sparse tables", "HyperLogLog intuition"],
    "Complexity Reasoning for Structures": ["worst vs average vs amortized", "space-time trade-offs", "choosing a structure from access pattern", "constant factors"],
  },
};

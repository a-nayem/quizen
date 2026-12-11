# Algorithms (`algorithms`)

Machine-readable spec: `data.js` (the checker reads it). This page is the human summary.

## Size
- 1500 questions: three language banks (java, c, python), each 500 questions.
- 100 per tier (easy, medium, hard, superhard, killer).
- Cell = 100 questions: 34 technical, 33 theoretical, 33 scenario.
- Time per question: 60 seconds.
- 15 cells to write. File pattern: `src/data/segments/parts/algo-java-<tier>-<chunk>.json` (one set per language).
- Wired into the app by `src/data/segments/algorithms.js` (generated).

## Kinds in this segment
- **technical**: A concrete snippet plus a concrete behavior: complexity, off-by-one, aliasing, overflow, iterator invalidation, recursion depth, a language-runtime detail.
- **theoretical**: Invariants, proofs, why an approach is correct, lower bounds, complexity classes, amortization, correctness arguments.
- **scenario**: A realistic situation (production incident, interview debate, review of an AI-generated patch, scaling event, memory budget, team disagreement) judged against real constraints.

## Code rule
- technical questions: `required`
- Technical questions carry a 3-15 line snippet in the bank language (code.lang = the bank language). Run it (java/javac, gcc with -fsanitize=address,undefined, python3) before claiming any behavior. Scenario questions carry a snippet in about half of the cases. Theoretical: code is null.

## Language flavor
- **java**: ArrayList vs LinkedList, HashMap treeification, int overflow, autoboxing and Integer cache, fail-fast iterators, StackOverflowError, String immutability, equals/hashCode contracts.
- **c**: pointers and arrays, malloc/free, realloc, struct padding, integer promotion and overflow, undefined behavior, stack size, qsort comparator pitfalls, off-by-one in buffers.
- **python**: list vs deque, dict ordering, mutable defaults, recursion limit, slicing cost, heapq min-heap only, big ints, generators, sorted stability, copy vs deepcopy.

## Topics (28) with pattern inspiration
Use the topic key exactly. Inspiration is for patterns only, never copy text.

- **Binary Search**: Binary Search; Search in Rotated Sorted Array; Find Minimum in Rotated Array; off-by-one and mid overflow
- **Binary Search on the Answer**: Koko Eating Bananas; Capacity to Ship Packages; Split Array Largest Sum; monotonic predicate
- **Sorting**: Merge Sort; Quick Sort pivots; stable vs unstable; Sort Colors; counting and radix sort limits
- **Quickselect & Selection**: Kth Largest Element; median of medians; partition invariants; expected vs worst case
- **Divide & Conquer**: Merge Sort counting inversions; Maximum Subarray; Closest Pair of Points; master theorem
- **Recursion & Memoization**: Fibonacci; Climbing Stairs; recursion depth limits; memo key design
- **Backtracking**: Subsets; Permutations; N-Queens; Combination Sum; pruning and duplicates
- **Dynamic Programming 1D**: House Robber; Coin Change; Decode Ways; Longest Increasing Subsequence; state definition
- **Dynamic Programming 2D & Strings**: Edit Distance; Longest Common Subsequence; Unique Paths; Regular Expression Matching; space optimization
- **Knapsack & Subset DP**: 0/1 Knapsack; Partition Equal Subset Sum; Target Sum; unbounded vs bounded
- **Bitmask & Tree DP**: Traveling Salesman style DP; House Robber III; Binary Tree Cameras; state compression
- **Greedy**: Jump Game; Gas Station; Interval scheduling; Task assignment; exchange argument vs counterexample
- **Graph Traversal (BFS and DFS)**: Number of Islands; Rotting Oranges; Word Ladder; Course Schedule; visited marking mistakes
- **Topological Sort & DAGs**: Course Schedule II; Alien Dictionary; Kahn vs DFS ordering; cycle detection
- **Shortest Paths**: Dijkstra; Network Delay Time; Cheapest Flights Within K Stops; Bellman-Ford; 0-1 BFS; negative edges
- **Minimum Spanning Trees**: Kruskal; Prim; Min Cost to Connect All Points; cut property
- **Union-Find in Algorithms**: Kruskal with DSU; Redundant Connection; offline connectivity; Number of Provinces
- **String Algorithms**: KMP prefix function; Rabin-Karp rolling hash; Z algorithm; Longest Palindromic Substring; hash collisions
- **Two Pointers & Sweep Line**: Merge Intervals sweep; Meeting Rooms II; skyline sweep; sorted-array pair search
- **Heaps in Algorithms**: Top K Frequent; Merge K Sorted Lists; Reorganize String; Find Median from Data Stream
- **Math & Number Theory**: Sieve of Eratosthenes; GCD and modular arithmetic; fast exponentiation; overflow and precision; Happy Number
- **Bit Tricks in Algorithms**: Single Number variants; subset enumeration with masks; XOR properties; bit counting
- **Amortized & Complexity Analysis**: amortized loops; recurrence solving; hidden quadratic behavior; constant factors vs asymptotics
- **Randomized Algorithms**: Reservoir Sampling; Random Pick with Weight; randomized quicksort; Fisher-Yates shuffle bias
- **Prefix, Hashing & Counting Tricks**: Subarray Sum Equals K; Longest Consecutive Sequence; counting with maps; meet in the middle
- **Matrix & Grid Algorithms**: Flood Fill; Longest Increasing Path in a Matrix; Pacific Atlantic Water Flow; grid DP vs BFS
- **NP-hardness & Approximation Reasoning**: Traveling Salesman; Subset Sum pseudo-polynomial; Set Cover greedy; when exact search is infeasible
- **Correctness, Invariants & Edge Cases**: loop invariants; overflow and empty input; stability and ties; proving greedy or DP correct

## Sources for patterns
- LeetCode (problem patterns only)
- NeetCode 150 and roadmap
- classic algorithms and data structures courses
- Reddit r/learnprogramming r/cscareerquestions r/leetcode debates
- language documentation for runtime behavior

## Avoid
- copying any problem statement, test case or editorial text
- asking the player to write code
- bare complexity answers without reasoning
- wrong options that are silly

## Cells
`algo-java-easy-1`, `algo-java-medium-1`, `algo-java-hard-1`, `algo-java-superhard-1`, `algo-java-killer-1`, `algo-c-easy-1`, `algo-c-medium-1`, `algo-c-hard-1`, `algo-c-superhard-1`, `algo-c-killer-1`, `algo-python-easy-1`, `algo-python-medium-1`, `algo-python-hard-1`, `algo-python-superhard-1`, `algo-python-killer-1`

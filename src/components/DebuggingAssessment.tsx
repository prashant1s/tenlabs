import styles from "./DebuggingAssessment.module.css";

const questions = [
  {
    title: "Minimum-cost grid path",
    prompt: "You can move right or down. The first row and column already hold their cumulative costs. Why does this update give 12 for the bottom-right cell of [[1, 9], [2, 2]] when the cheapest path costs 5?",
    bug: "dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) + grid[i][j];",
    answer: "The two predecessors cost 10 and 3. Choose the cheaper one before adding the current cell’s cost of 2.",
    fix: "dp[i][j] = min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j];",
  },
  {
    title: "0/1 knapsack",
    prompt: "One item weighs 2 and is worth 5. The bag holds 4. Why can this take-item branch report a value of 10 when each item may be used only once?",
    bug: "take = value + dp[i][capacity - weight];",
    answer: "Row i already includes the current item. Read the remaining capacity from the previous row, where that item was still unavailable. The best value is 5.",
    fix: "take = value + dp[i - 1][capacity - weight];",
  },
  {
    title: "Binary search tree insertion",
    prompt: "A C++ insertion function returns the updated subtree root. Inserting 8 into an empty tree still leaves the root empty. What should the base case return?",
    bug: "if (root == nullptr) return nullptr;",
    answer: "An empty link is the insertion point. Create the node there and return its pointer so the caller can attach it.",
    fix: "if (root == nullptr) return new Node(value);",
  },
  {
    title: "Breadth-first search",
    prompt: "A queue visits a graph one level at a time. Two vertices in the same level both lead to vertex 3. Why can this code queue vertex 3 twice?",
    bug: "if (!visited[next]) q.push(next);",
    answer: "Mark each vertex as soon as it enters the queue, including the source when starting the search. The second incoming edge will then find vertex 3 marked.",
    fix: "if (!visited[next]) {\n    visited[next] = true;\n    q.push(next);\n}",
  },
  {
    title: "Binary tree height",
    prompt: "Height counts nodes on the longest root-to-leaf path. A root with two descendants in a right-hand chain should have height 3. Which parts of this Java recursion need to change?",
    bug: "if (root == null) return 1;\nreturn Math.min(height(root.left), height(root.left));",
    answer: "An empty subtree contributes zero nodes. Measure both children, keep the taller subtree and add one for the current node.",
    fix: "if (root == null) return 0;\nreturn 1 + Math.max(height(root.left), height(root.right));",
  },
  {
    title: "Depth-first search",
    prompt: "A Java DFS returns immediately for a visited vertex. Starting with all flags false, this loop never reaches the first unvisited neighbor. How should it traverse an undirected cycle?",
    bug: "for (int next : graph.get(node)) {\n    if (visited[next]) dfs(node, graph, visited);\n}",
    answer: "Mark the current vertex before exploring its neighbors. Recurse on each unseen neighbor using its vertex number. The mark prevents the return edge from restarting the search.",
    fix: "visited[node] = true;\nfor (int next : graph.get(node)) {\n    if (!visited[next]) dfs(next, graph, visited);\n}",
  },
  {
    title: "Longest common subsequence",
    prompt: "The table stores the LCS length for each pair of string prefixes. When the last characters match, this assignment still gives 0 for the strings “a” and “a”. Which prefixes should supply the previous length?",
    bug: "dp[i][j] = dp[i - 1][j];",
    answer: "Use the prefixes ending just before both matching characters. Extend their common subsequence by one for the new match. The one-character example then returns 1.",
    fix: "dp[i][j] = dp[i - 1][j - 1] + 1;",
  },
  {
    title: "Equal-sum partition",
    prompt: "For [1, 2, 5], the target is half the total, or 4. With reachable[0] set to true, why does this loop claim that a subset sums to 4?",
    bug: "for (int s = value; s <= target; s++)\n    reachable[s] |= reachable[s - value];",
    answer: "Scanning upward lets a newly reached sum feed the next update, so the single 1 can be counted four times. Scan downward for each value to use each element at most once. This input then returns false.",
    fix: "for (int s = target; s >= value; s--)\n    reachable[s] |= reachable[s - value];",
  },
  {
    title: "Topological ordering",
    prompt: "Task 0 must finish before task 1. When building incoming-edge counts for the edge from 0 to 1, which task should receive the increment?",
    bug: "for (int next : graph.get(task)) indegree[task]++;",
    answer: "The edge enters task 1. Increment the destination’s count so task 0 starts with zero prerequisites. After processing task 0, decrement task 1’s count to make it ready.",
    fix: "for (int next : graph.get(task)) indegree[next]++;",
  },
  {
    title: "Counting connected components",
    prompt: "Vertices 0 and 1 share an edge, and vertex 2 is isolated. All visited flags start false. Why does this outer loop count zero components instead of two?",
    bug: "if (visited[i]) {\n    components++;\n    dfs(i, graph, visited);\n}",
    answer: "Start a traversal whenever the scan finds an unseen vertex. DFS marks its whole component, so vertex 1 is skipped after visiting 0. The isolated vertex starts the second component.",
    fix: "if (!visited[i]) {\n    components++;\n    dfs(i, graph, visited);\n}",
  },
];

export function DebuggingAssessment() {
  return (
    <section id="ai-debugging" aria-labelledby="debugging-title">
      <h2 id="debugging-title">AI debugging assessment</h2>
      <p>Practice with 10 debugging questions adapted from the KN Academy Courses question set.</p>
      {questions.map(({ title, prompt, bug, answer, fix }, index) => (
        <article key={title} className={styles.question}>
          <h3>{index + 1}. {title}</h3>
          <p>{prompt}</p>
          <pre><code>{bug}</code></pre>
          <div className={styles.answer}>
            <strong>Answer</strong>
            <p>{answer}</p>
            <pre><code>{fix}</code></pre>
          </div>
        </article>
      ))}
    </section>
  );
}

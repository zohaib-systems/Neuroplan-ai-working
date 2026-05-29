import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CATALOG = [
  {
    title: "Introduction to Biology",
    subject: "Biology",
    description: "A comprehensive introduction to core biology concepts, from the cell to ecosystems.",
    difficulty: 2,
    chapters: [
      {
        title: "Cell Biology",
        description: "The cell is the basic unit of life. Understand its structure, organelles, and processes.",
        position: 0,
        topics: [
          { title: "Cell Structure & Organelles", description: "Nucleus, mitochondria, ribosomes, and endomembrane systems.", difficulty: 2, position: 0 },
          { title: "Cell Membrane & Transport", description: "Phospholipid bilayer, osmosis, and transport mechanisms.", difficulty: 3, position: 1 },
          { title: "Cell Division: Mitosis", description: "Phases of mitosis, spindle formation, and cytokinesis.", difficulty: 3, position: 2 },
          { title: "Cell Division: Meiosis", description: "Meiosis I and II, crossing over, and gamete production.", difficulty: 4, position: 3 },
        ],
      },
      {
        title: "Molecular Genetics",
        description: "DNA, RNA, and the molecular machines that replicate and express genetic information.",
        position: 1,
        topics: [
          { title: "DNA Structure & Replication", description: "Double helix, base pairing, and DNA polymerase.", difficulty: 3, position: 0 },
          { title: "Transcription & Translation", description: "mRNA synthesis, ribosome function, and protein assembly.", difficulty: 4, position: 1 },
          { title: "Mendelian Genetics", description: "Dominance, segregation, independent assortment, and Punnett squares.", difficulty: 2, position: 2 },
          { title: "Mutations & DNA Repair", description: "Point mutations, frameshift mutations, and repair mechanisms.", difficulty: 4, position: 3 },
        ],
      },
      {
        title: "Evolution & Natural Selection",
        description: "How populations change over time driven by variation and selection.",
        position: 2,
        topics: [
          { title: "Darwin's Theory of Evolution", description: "Natural selection, fitness, adaptation, and fossil evidence.", difficulty: 2, position: 0 },
          { title: "Population Genetics", description: "Allele frequencies, drift, gene flow, and Hardy-Weinberg.", difficulty: 4, position: 1 },
          { title: "Speciation", description: "Allopatric and sympatric speciation and reproductive isolation.", difficulty: 3, position: 2 },
        ],
      },
    ],
  },
  {
    title: "Data Structures & Algorithms",
    subject: "Computer Science",
    description: "Master the core data structures and algorithms used in software engineering.",
    difficulty: 4,
    chapters: [
      {
        title: "Arrays & Strings",
        description: "The building blocks of modern data manipulation.",
        position: 0,
        topics: [
          { title: "Array Fundamentals & Complexity", description: "Indexing, traversal, insertion/deletion, and Big-O.", difficulty: 2, position: 0 },
          { title: "Two-Pointer Technique", description: "Sliding window, converging pointers, and common patterns.", difficulty: 3, position: 1 },
          { title: "String Manipulation", description: "Reversal, anagram detection, substring search, and KMP.", difficulty: 3, position: 2 },
          { title: "Hash Maps & Sets", description: "Hash functions, collisions, and O(1) lookup patterns.", difficulty: 3, position: 3 },
        ],
      },
      {
        title: "Trees & Graphs",
        description: "Hierarchical and networked data structures used in real systems.",
        position: 1,
        topics: [
          { title: "Binary Trees & BSTs", description: "Traversals, insertion, deletion, and balance.", difficulty: 3, position: 0 },
          { title: "Heaps & Priority Queues", description: "Heapify, heap sort, and priority scheduling.", difficulty: 4, position: 1 },
          { title: "Graph Representation", description: "Adjacency list vs matrix, directed vs undirected graphs.", difficulty: 3, position: 2 },
          { title: "BFS & DFS", description: "Traversal, cycle detection, and topological sorting.", difficulty: 4, position: 3 },
          { title: "Shortest Path Algorithms", description: "Dijkstra, Bellman-Ford, and A*.", difficulty: 5, position: 4 },
        ],
      },
      {
        title: "Dynamic Programming",
        description: "Break complex problems into overlapping subproblems.",
        position: 2,
        topics: [
          { title: "Memoization & Tabulation", description: "Top-down vs bottom-up DP and state transitions.", difficulty: 4, position: 0 },
          { title: "Classic DP Problems", description: "Fibonacci, coin change, LCS, knapsack.", difficulty: 5, position: 1 },
          { title: "2D Dynamic Programming", description: "Grid traversal, edit distance, matrix chain multiplication.", difficulty: 5, position: 2 },
        ],
      },
    ],
  },
  {
    title: "Macroeconomics",
    subject: "Economics",
    description: "Understand how national economies work, from GDP to monetary policy.",
    difficulty: 3,
    chapters: [
      {
        title: "National Income & Output",
        description: "How we measure economic performance at the national level.",
        position: 0,
        topics: [
          { title: "GDP & National Accounts", description: "Components of GDP, real vs nominal GDP, GDP deflator.", difficulty: 2, position: 0 },
          { title: "Economic Growth", description: "Solow model, capital accumulation, productivity.", difficulty: 4, position: 1 },
          { title: "Business Cycles", description: "Recessions, expansions, indicators, and aggregate demand.", difficulty: 3, position: 2 },
        ],
      },
      {
        title: "Money & Monetary Policy",
        description: "How central banks control money supply and influence activity.",
        position: 1,
        topics: [
          { title: "Money Supply & Banking", description: "M1/M2, fractional reserves, money multiplier.", difficulty: 3, position: 0 },
          { title: "Central Banking & Interest Rates", description: "Open market ops, discount rate, reserve requirements.", difficulty: 3, position: 1 },
          { title: "Inflation & Deflation", description: "CPI, causes of inflation, Phillips curve, stagflation.", difficulty: 3, position: 2 },
        ],
      },
      {
        title: "Fiscal Policy & Trade",
        description: "Government spending, taxation, and global trade.",
        position: 2,
        topics: [
          { title: "Government Spending & Taxation", description: "Expansionary vs contractionary policy and multipliers.", difficulty: 3, position: 0 },
          { title: "International Trade", description: "Comparative advantage, trade balances, and tariffs.", difficulty: 3, position: 1 },
          { title: "Exchange Rates", description: "Spot rates, PPP, current and capital accounts.", difficulty: 4, position: 2 },
        ],
      },
    ],
  },
  {
    title: "Cognitive Psychology",
    subject: "Psychology",
    description: "Explore how the mind processes information, forms memories, and makes decisions.",
    difficulty: 3,
    chapters: [
      {
        title: "Memory Systems",
        description: "How the brain encodes, stores, and retrieves information.",
        position: 0,
        topics: [
          { title: "Sensory, Short-term & Long-term Memory", description: "Atkinson-Shiffrin model and capacity limits.", difficulty: 2, position: 0 },
          { title: "Working Memory", description: "Baddeley's model and executive control.", difficulty: 3, position: 1 },
          { title: "Memory Encoding & Retrieval", description: "Levels of processing and retrieval cues.", difficulty: 3, position: 2 },
          { title: "Memory Failures & False Memories", description: "Forgetting, interference, and misinformation effects.", difficulty: 4, position: 3 },
        ],
      },
      {
        title: "Attention & Perception",
        description: "How the brain selects, filters, and interprets sensory information.",
        position: 1,
        topics: [
          { title: "Selective & Divided Attention", description: "Spotlight model, dual-task performance.", difficulty: 3, position: 0 },
          { title: "Top-down & Bottom-up Processing", description: "Schema-driven perception, priming, context effects.", difficulty: 3, position: 1 },
          { title: "Perceptual Organization", description: "Gestalt principles, figure-ground, object recognition.", difficulty: 2, position: 2 },
        ],
      },
      {
        title: "Problem Solving & Decisions",
        description: "How people reason and make decisions, often irrationally.",
        position: 2,
        topics: [
          { title: "Problem Solving Strategies", description: "Algorithms vs heuristics and insight problems.", difficulty: 3, position: 0 },
          { title: "Heuristics & Biases", description: "Availability, representativeness, anchoring.", difficulty: 4, position: 1 },
          { title: "Dual-Process Theory", description: "System 1 vs System 2 thinking.", difficulty: 3, position: 2 },
        ],
      },
    ],
  },
];

async function main() {
  console.log("Seeding catalog...");

  for (const course of CATALOG) {
    const existing = await prisma.catalogCourse.findFirst({ where: { title: course.title } });
    if (existing) {
      console.log(`  Skipping existing course: ${course.title}`);
      continue;
    }

    const created = await prisma.catalogCourse.create({
      data: {
        title: course.title,
        subject: course.subject,
        description: course.description,
        difficulty: course.difficulty,
        chapters: {
          create: course.chapters.map((ch) => ({
            title: ch.title,
            description: ch.description,
            position: ch.position,
            topics: {
              create: ch.topics.map((t) => ({
                title: t.title,
                description: t.description,
                difficulty: t.difficulty,
                position: t.position,
              })),
            },
          })),
        },
      },
    });
    console.log(`  Created: ${created.title}`);
  }

  console.log("Seed complete.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

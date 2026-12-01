// Day-wise Cue Card Curriculum for Yash Jha (Backend -> GenAI -> Agentic AI -> FDE)
window.ROADMAP_DAYS = [
  // ================= PHASE 1: BACKEND & DATABASE CORE =================
  {
    day: 1, phase: "Phase 1", step: "Step 1",
    title: "Python Internals: GIL, Threads vs. Multiprocessing vs. Asyncio",
    prereq: "Prereq: Basic Python syntax",
    summary: "Understand why CPython's Global Interpreter Lock limits CPU threads and why asyncio scales I/O-bound AI backends.",
    tasks: [
      { kind: "Theory", text: "Study CPython GIL, I/O-bound vs CPU-bound workloads, and how the asyncio event loop schedules coroutines." },
      { kind: "Hands-On", text: "Write a 30-line script comparing sync requests vs asyncio.gather for 10 simulated 1s API calls." },
      { kind: "C++ DSA", text: "Arrays & HashMaps: Solve Two Sum + Contains Duplicate in C++ (45 min)." },
      { kind: "Verify", text: "Explain out loud why time.sleep(5) inside an async def FastAPI route freezes all users." }
    ],
    resources: "Python asyncio official docs + ArjanCodes 'AsyncIO' walkthrough + NeetCode 150 (Arrays).",
    gate: "Can write async gather + context managers from scratch and explain GIL vs event loop without notes."
  },
  {
    day: 2, phase: "Phase 1", step: "Step 1",
    title: "Async HTTP Clients: httpx, Timeouts, Retries & Pooling",
    prereq: "Prereq: Day 1",
    summary: "Production AI backends call external LLM APIs. Never ship an HTTP call without timeouts and bounded retries.",
    tasks: [
      { kind: "Theory", text: "Learn connect vs read timeouts, exponential backoff with jitter, and HTTP connection pooling." },
      { kind: "Hands-On", text: "In Focus Day (backend/agent.py), review LLM timeout handling and convert _call_llm_structured to support async httpx/AsyncOpenAI." },
      { kind: "C++ DSA", text: "Arrays & HashMaps: Valid Anagram + Group Anagrams in C++ (45 min)." },
      { kind: "Verify", text: "Run Focus Day with 10 concurrent /health + /api/plan/generate calls and confirm zero event-loop blocking." }
    ],
    resources: "HTTPX AsyncClient docs + OpenAI Python SDK AsyncOpenAI docs.",
    gate: "Zero unguarded network calls; can explain why jitter prevents thundering-herd retries."
  },
  {
    day: 3, phase: "Phase 1", step: "Step 2",
    title: "HTTP, REST Semantics & Status Code Discipline",
    prereq: "Prereq: Day 2",
    summary: "Master TCP/TLS handshakes, HTTP/1.1 vs HTTP/2, idempotency, and exact HTTP status codes.",
    tasks: [
      { kind: "Theory", text: "Review idempotent methods (GET, PUT, DELETE) vs POST, and 400 vs 401 vs 403 vs 404 vs 409 vs 422 vs 429 vs 502." },
      { kind: "Hands-On", text: "Audit all endpoints in Focus Day & CourseForge for consistent JSON error schemas and status codes." },
      { kind: "C++ DSA", text: "Arrays & HashMaps: Top K Frequent Elements + Product of Array Except Self (C++)." },
      { kind: "Verify", text: "Explain what happens from typing a URL in a browser to receiving a FastAPI JSON response." }
    ],
    resources: "MDN HTTP Overview + FastAPI Error Handling docs.",
    gate: "Can pick the exact HTTP status code for any failure scenario in an interview."
  },
  {
    day: 4, phase: "Phase 1", step: "Step 2",
    title: "FastAPI Architecture: Depends, Middleware & Cursor Pagination",
    prereq: "Prereq: Day 3",
    summary: "Go beyond @app.get() — master Dependency Injection, lifespan hooks, Pydantic v2, and cursor pagination.",
    tasks: [
      { kind: "Theory", text: "Study FastAPI Depends() graph resolution, ASGI middleware ordering, and offset vs cursor pagination." },
      { kind: "Hands-On", text: "Add a cursor-paginated history endpoint (GET /api/plans?cursor=...) to Focus Day with Pydantic v2 validation." },
      { kind: "C++ DSA", text: "Two Pointers: Valid Palindrome + Two Sum II in C++ (45 min)." },
      { kind: "Verify", text: "Explain why OFFSET 100000 is slow in SQL while keyset/cursor pagination stays O(log N)." }
    ],
    resources: "FastAPI Official Tutorial (Dependencies, Middleware, Lifespan) + Pydantic v2 docs.",
    gate: "Can build a FastAPI router with Depends, lifespan DB init, and keyset pagination without AI."
  },
  {
    day: 5, phase: "Phase 1", step: "Step 3",
    title: "PostgreSQL Setup, ACID & Transaction Isolation Levels",
    prereq: "Prereq: Basic SQL",
    summary: "Move beyond SQLite. Understand ACID guarantees, dirty/phantom reads, and row-level locking.",
    tasks: [
      { kind: "Theory", text: "Study ACID, Read Committed vs Repeatable Read vs Serializable, and SELECT ... FOR UPDATE." },
      { kind: "Hands-On", text: "Create docker-compose.yml in Focus Day running PostgreSQL 16 and connect FastAPI via DATABASE_URL." },
      { kind: "C++ DSA", text: "Two Pointers: 3Sum + Container With Most Water in C++ (45 min)." },
      { kind: "Verify", text: "Demonstrate a race condition in 2 psql terminals and fix it using BEGIN; SELECT ... FOR UPDATE;." }
    ],
    resources: "PostgreSQL Transaction Isolation docs + Docker Compose official guide.",
    gate: "Focus Day runs cleanly against PostgreSQL 16 in Docker; can explain Read Committed vs Serializable."
  },
  {
    day: 6, phase: "Phase 1", step: "Step 3",
    title: "B-Tree Indexes & Reading EXPLAIN ANALYZE",
    prereq: "Prereq: Day 5",
    summary: "Stop guessing why queries are slow. Read actual Postgres query plans and design composite indexes.",
    tasks: [
      { kind: "Theory", text: "Learn B-Tree index structure, leftmost-prefix rule for composite indexes, and when indexes slow down writes." },
      { kind: "Hands-On", text: "Seed 100k synthetic rows into Postgres, run EXPLAIN ANALYZE before & after adding index on (plan_date, priority)." },
      { kind: "C++ DSA", text: "Sliding Window: Best Time to Buy & Sell Stock + Longest Substring Without Repeating Characters (C++)." },
      { kind: "Verify", text: "Save the Seq Scan vs Index Scan timing screenshot/output into your notes." }
    ],
    resources: "Use The Index, Luke (use-the-index-luke.com) — Chapters 1 & 2.",
    gate: "Can read an EXPLAIN ANALYZE plan and explain why a composite index (a, b) helps WHERE a=? AND b=? but not WHERE b=?."
  },
  {
    day: 7, phase: "Phase 1", step: "Step 4",
    title: "SQLAlchemy 2.0: N+1 Queries, Eager Loading & Pooling",
    prereq: "Prereq: Day 6",
    summary: "The #1 ORM bug in production backends is the N+1 query problem. Learn to spot and kill it.",
    tasks: [
      { kind: "Theory", text: "Understand lazy loading vs selectinload vs joinedload, and SQLAlchemy QueuePool sizing." },
      { kind: "Hands-On", text: "Enable SQL echo=True in Focus Day, spot N+1 queries in _serialize_day, and fix them with selectinload." },
      { kind: "C++ DSA", text: "Sliding Window: Longest Repeating Character Replacement + Permutation in String (C++)." },
      { kind: "Verify", text: "Write a Pytest assertion counting SQL statements to prove /api/day/{date} runs in <= 3 queries." }
    ],
    resources: "SQLAlchemy 2.0 Relationship Loading Techniques docs.",
    gate: "Can explain selectinload vs joinedload trade-offs for 1-to-many collections."
  },
  {
    day: 8, phase: "Phase 1", step: "Step 4",
    title: "Schema Evolution with Alembic Migrations",
    prereq: "Prereq: Day 7",
    summary: "Production databases cannot use create_all(). Master versioned, reversible schema migrations.",
    tasks: [
      { kind: "Theory", text: "Learn Alembic revision graphs, autogenerate pitfalls, and zero-downtime column additions." },
      { kind: "Hands-On", text: "Initialize Alembic in Focus Day, generate initial migration, and replace Base.metadata.create_all()." },
      { kind: "C++ DSA", text: "Binary Search: Binary Search + Search a 2D Matrix in C++ (45 min)." },
      { kind: "Verify", text: "Run alembic upgrade head -> alembic downgrade -1 -> alembic upgrade head cleanly on Postgres." }
    ],
    resources: "Alembic Official Tutorial.",
    gate: "Zero create_all() in production startup; clean reversible migrations tested."
  },

  // ================= PHASE 2: PRODUCTION BACKEND & SYSTEM DESIGN =================
  {
    day: 9, phase: "Phase 2", step: "Step 5",
    title: "Password Hashing, JWT (Access + Refresh) & OAuth2",
    prereq: "Prereq: Step 2 & 4",
    summary: "Implement secure stateless authentication and know when JWTs fall short (revocation).",
    tasks: [
      { kind: "Theory", text: "Study argon2/bcrypt salting, JWT structure (header.payload.sig), access vs refresh token rotation." },
      { kind: "Hands-On", text: "Add User model + /auth/register + /auth/login (JWT) to Focus Day." },
      { kind: "C++ DSA", text: "Binary Search: Koko Eating Bananas + Find Minimum in Rotated Sorted Array (C++)." },
      { kind: "Verify", text: "Explain how to revoke a compromised JWT before its expiry." }
    ],
    resources: "FastAPI Security (OAuth2 with Password & Bearer JWT) docs.",
    gate: "Working JWT login & protected endpoints with Pytest auth tests."
  },
  {
    day: 10, phase: "Phase 2", step: "Step 5",
    title: "Authorization (RBAC) & OWASP API Top 10 (BOLA, SSRF)",
    prereq: "Prereq: Day 9",
    summary: "Authentication proves who you are; Authorization proves what you can touch. Prevent BOLA/IDOR bugs.",
    tasks: [
      { kind: "Theory", text: "Study OWASP API Top 10: BOLA/IDOR, Mass Assignment, SSRF, and SQL Injection." },
      { kind: "Hands-On", text: "Enforce plan.user_id == current_user.id on all Focus Day task/plan endpoints + write Pytest BOLA tests (expect 403/404)." },
      { kind: "C++ DSA", text: "Stacks: Valid Parentheses + Min Stack in C++ (45 min)." },
      { kind: "Verify", text: "User A trying to DELETE User B's task returns 404/403 in Pytest." }
    ],
    resources: "OWASP API Security Top 10 Cheat Sheet.",
    gate: "Every resource query is scoped by current_user.id; BOLA test passes."
  },
  {
    day: 11, phase: "Phase 2", step: "Step 6",
    title: "Redis Caching: Cache-Aside, TTL & Stampede Prevention",
    prereq: "Prereq: Day 10",
    summary: "Speed up read-heavy endpoints with Redis without serving stale or corrupted data.",
    tasks: [
      { kind: "Theory", text: "Learn cache-aside vs write-through, eviction policies (LRU), and cache stampede / thundering herd." },
      { kind: "Hands-On", text: "Add Redis to docker-compose.yml and cache GET /api/day/{date} with invalidation on POST/PATCH/DELETE." },
      { kind: "C++ DSA", text: "Stacks: Daily Temperatures + Evaluate Reverse Polish Notation (C++)." },
      { kind: "Verify", text: "Inspect keys in redis-cli and confirm cache hit vs cache invalidation on task update." }
    ],
    resources: "Redis University RU101 + ByteByteGo Caching Guide.",
    gate: "Can explain cache-aside invalidation race conditions and how to mitigate cache stampedes."
  },
  {
    day: 12, phase: "Phase 2", step: "Step 6",
    title: "Distributed Rate Limiting (Token Bucket & Sliding Window)",
    prereq: "Prereq: Day 11",
    summary: "Protect expensive LLM endpoints from abuse and runaway bills using Redis-backed rate limiters.",
    tasks: [
      { kind: "Theory", text: "Compare Fixed Window, Sliding Window Log/Counter, and Token Bucket algorithms." },
      { kind: "Hands-On", text: "Build a Redis sliding-window rate limiter dependency in FastAPI returning 429 + Retry-After on /api/plan/generate." },
      { kind: "C++ DSA", text: "Linked Lists: Reverse Linked List + Merge Two Sorted Lists (C++)." },
      { kind: "Verify", text: "Pytest verifies N+1th request within 60s returns HTTP 429." }
    ],
    resources: "Redis Rate Limiting Pattern docs + System Design Interview Ch. 4.",
    gate: "Working Redis rate limiter + whiteboard explanation of Token Bucket vs Sliding Window."
  },
  {
    day: 13, phase: "Phase 2", step: "Step 7",
    title: "Async Background Workers (ARQ/Celery) & Idempotency",
    prereq: "Prereq: Day 12",
    summary: "Never run Whisper transcription or multi-minute scraping inside an HTTP request thread.",
    tasks: [
      { kind: "Theory", text: "Study producer-consumer queues, idempotency keys, exponential backoff retries, and Dead-Letter Queues (DLQ)." },
      { kind: "Hands-On", text: "Design/prototype an ARQ (Redis) worker for CourseForge video ingestion with job status polling." },
      { kind: "C++ DSA", text: "Linked Lists: Linked List Cycle + Remove Nth Node From End (C++)." },
      { kind: "Verify", text: "Explain what happens if a worker crashes mid-job and how idempotency prevents duplicate DB rows." }
    ],
    resources: "ARQ (Async Redis Queue) docs + Stripe Blog: 'Designing Robust and Predictable APIs with Idempotency'.",
    gate: "Can design a resilient job queue with retries, DLQ, and idempotent state transitions."
  },
  {
    day: 14, phase: "Phase 2", step: "Step 8",
    title: "Structured Logging, Observability & AWS Cloud Equivalents",
    prereq: "Prereq: Days 9–13",
    summary: "Know how to debug production failures fast and map your stack to standard AWS interview blocks.",
    tasks: [
      { kind: "Theory", text: "Learn structured JSON logging (request_id, latency_ms), p50/p95/p99, and AWS equivalents: S3, RDS, SQS, ECS/App Runner." },
      { kind: "Hands-On", text: "Add request-ID + latency_ms JSON logging middleware to Focus Day." },
      { kind: "C++ DSA", text: "Trees: Invert Binary Tree + Maximum Depth of Binary Tree (C++)." },
      { kind: "Verify", text: "Explain how CourseForge maps 1-to-1 onto AWS (ECS + RDS Postgres + S3 + SQS)." }
    ],
    resources: "DDIA Ch. 1 + OpenTelemetry Python Quickstart.",
    gate: "JSON logs show request_id and duration_ms on every call; fluent in AWS building blocks."
  },
  {
    day: 15, phase: "Phase 2", step: "Step 8",
    title: "System Design Drill Day (5 Core Architectures)",
    prereq: "Prereq: Day 14",
    summary: "Practice whiteboarding full systems in 30 minutes: requirements -> API -> DB -> bottlenecks -> scaling.",
    tasks: [
      { kind: "Theory", text: "Whiteboard (1) Rate Limiter, (2) Async Video Pipeline (CourseForge), (3) Email Outreach/Warmup System." },
      { kind: "Hands-On", text: "Whiteboard (4) Multi-Tenant RAG Knowledge Base, (5) Streaming AI Chat Service with token budgets." },
      { kind: "C++ DSA", text: "Trees: Lowest Common Ancestor of BST + Binary Tree Level Order Traversal (C++)." },
      { kind: "Verify", text: "For each of the 5 designs, identify the #1 bottleneck at 100x scale and how you fix it." }
    ],
    resources: "System Design Interview Vol. 1 (Alex Xu) + HelloInterview.",
    gate: "Can present any of the 5 designs cleanly in 30 minutes with concrete capacity math."
  },

  // ================= PHASE 3: GENERATIVE AI & PRODUCTION RAG =================
  {
    day: 16, phase: "Phase 3", step: "Step 9",
    title: "LLM Internals: Tokenization, Context Windows & Latency (TTFT/TPOT)",
    prereq: "Prereq: Step 1",
    summary: "Understand what happens inside an LLM call so you can optimize cost, speed, and reliability.",
    tasks: [
      { kind: "Theory", text: "Study BPE tokenization, lost-in-the-middle effect, KV cache intuition, TTFT vs TPOT, and streaming SSE." },
      { kind: "Hands-On", text: "Log prompt_tokens, completion_tokens, latency_ms, and estimated USD cost on every Focus Day LLM call." },
      { kind: "C++ DSA", text: "Trees: Validate Binary Search Tree + Kth Smallest Element in a BST (C++)." },
      { kind: "Verify", text: "Calculate the exact monthly cost of 10,000 daily scheduling runs on gpt-4o-mini." }
    ],
    resources: "Andrej Karpathy 'Intro to LLMs' + OpenAI Latency Optimization Guide.",
    gate: "Can explain TTFT vs TPOT and why streaming improves perceived latency."
  },
  {
    day: 17, phase: "Phase 3", step: "Step 9",
    title: "Strict Structured Outputs (Constrained Decoding vs JSON Mode)",
    prereq: "Prereq: Day 16",
    summary: "Never parse LLM strings with fragile regex. Guarantee schema validity at generation time.",
    tasks: [
      { kind: "Theory", text: "Compare prompt-only JSON, response_format json_object, and strict JSON Schema constrained decoding." },
      { kind: "Hands-On", text: "Upgrade Focus Day's _call_llm_structured to use OpenAI strict Pydantic structured outputs (beta.chat.completions.parse)." },
      { kind: "C++ DSA", text: "Heaps: Kth Largest Element in a Stream + Top K Frequent Elements (Heap approach, C++)." },
      { kind: "Verify", text: "Confirm Pydantic model parsing never fails on valid responses." }
    ],
    resources: "OpenAI Structured Outputs documentation.",
    gate: "Can explain how grammar/FSM-constrained decoding guarantees 100% schema adherence."
  },
  {
    day: 18, phase: "Phase 3", step: "Step 10",
    title: "Tool & Function Calling Internals",
    prereq: "Prereq: Day 17",
    summary: "Understand the exact multi-turn message protocol behind LLM tool calling and safe execution.",
    tasks: [
      { kind: "Theory", text: "Trace the tool-call loop: assistant tool_calls -> local Python execution -> role='tool' message -> final response." },
      { kind: "Hands-On", text: "Expose validate_schedule_constraints and get_past_memory as explicit OpenAI tool schemas in Focus Day." },
      { kind: "C++ DSA", text: "Heaps: Merge K Sorted Lists or Find Median from Data Stream (C++)." },
      { kind: "Verify", text: "Test invalid tool arguments and verify graceful error feedback to the model." }
    ],
    resources: "OpenAI Function Calling Guide + Anthropic Tool Use Best Practices.",
    gate: "Can implement a raw tool-calling loop without any framework magic."
  },
  {
    day: 19, phase: "Phase 3", step: "Step 11",
    title: "Chunking Strategies & Dense Embeddings (pgvector)",
    prereq: "Prereq: Step 3 & 9",
    summary: "Garbage chunks = garbage RAG. Master structure-aware chunking and HNSW vector indexing.",
    tasks: [
      { kind: "Theory", text: "Compare fixed-size vs recursive vs structure-aware chunking, cosine similarity, and pgvector HNSW vs IVFFlat." },
      { kind: "Hands-On", text: "Experiment with pgvector in Postgres or compute embeddings on CourseForge transcript chunks with overlap." },
      { kind: "C++ DSA", text: "Graphs: Number of Islands + Clone Graph (BFS/DFS in C++)." },
      { kind: "Verify", text: "Explain why chunk overlap and metadata (video_id, start_sec) matter for citations." }
    ],
    resources: "pgvector docs + Anthropic 'Contextual Retrieval' blog.",
    gate: "Can explain HNSW trade-offs (recall vs memory vs build speed)."
  },
  {
    day: 20, phase: "Phase 3", step: "Step 11",
    title: "Hybrid Search (BM25 + Vector) & Cross-Encoder Reranking",
    prereq: "Prereq: Day 19",
    summary: "Dense vectors miss exact acronyms/error codes; BM25 misses synonyms. Combine both + rerank.",
    tasks: [
      { kind: "Theory", text: "Learn BM25 scoring, Reciprocal Rank Fusion (RRF), and bi-encoder vs cross-encoder reranking." },
      { kind: "Hands-On", text: "Implement Hybrid Search (BM25 + vector score fusion via RRF) in CourseForge's RAG retriever." },
      { kind: "C++ DSA", text: "Graphs: Course Schedule (Topological Sort / Cycle Detection in C++)." },
      { kind: "Verify", text: "Test exact-keyword queries (e.g. '403 Forbidden' or 'SM-2') vs conceptual queries and compare recall." }
    ],
    resources: "Pinecone/Weaviate Hybrid Search & RRF guides.",
    gate: "Can explain why bi-encoders are fast for retrieval while cross-encoders are used only on top-20."
  },
  {
    day: 21, phase: "Phase 3", step: "Step 12",
    title: "RAG Grounding, Abstention & Automated RAG Evals",
    prereq: "Prereq: Day 20",
    summary: "Measure your RAG pipeline instead of eyeballing it. Catch hallucinations before users do.",
    tasks: [
      { kind: "Theory", text: "Study Context Recall@K, Context Precision, Faithfulness (LLM-as-a-Judge), and abstention thresholds." },
      { kind: "Hands-On", text: "Create evals/eval_rag.py in CourseForge with 20 golden Q&A pairs (including unanswerable questions)." },
      { kind: "C++ DSA", text: "Graphs: Pacific Atlantic Water Flow or Rotting Oranges (C++)." },
      { kind: "Verify", text: "Confirm unanswerable questions trigger honest abstention with zero fabricated timestamps." }
    ],
    resources: "Hamel Husain 'Your AI Product Needs Evals' + Ragas/DeepEval concepts.",
    gate: "Automated RAG eval script prints Recall@K and Faithfulness % cleanly."
  },

  // ================= PHASE 4: AGENTIC AI & RELIABILITY =================
  {
    day: 22, phase: "Phase 4", step: "Step 13",
    title: "Workflows vs. Autonomous Agents (Anthropic Patterns)",
    prereq: "Prereq: Step 10",
    summary: "Senior AI engineers know when NOT to build an autonomous agent. Master all 5 workflow patterns.",
    tasks: [
      { kind: "Theory", text: "Read Anthropic's 'Building Effective Agents': Chaining, Routing, Parallelization, Orchestrator-Workers, Evaluator-Optimizer." },
      { kind: "Hands-On", text: "Map CourseForge (DAG pipeline) vs Focus Day (Evaluator-Optimizer loop) in a clean architecture diagram." },
      { kind: "C++ DSA", text: "Dynamic Programming: Climbing Stairs + House Robber in C++ (45 min)." },
      { kind: "Verify", text: "Explain when a simple deterministic workflow beats an autonomous ReAct agent." }
    ],
    resources: "Anthropic Engineering Blog: 'Building Effective Agents'.",
    gate: "Can whiteboard all 5 patterns and justify cost/latency/reliability trade-offs."
  },
  {
    day: 23, phase: "Phase 4", step: "Step 14",
    title: "Stateful LangGraph: Checkpointers & Resumable Threads",
    prereq: "Prereq: Day 22",
    summary: "Turn stateless one-shot scripts into persistent, resumable multi-step agent threads.",
    tasks: [
      { kind: "Theory", text: "Study LangGraph StateGraph reducers, thread_id, and PostgresSaver checkpointers." },
      { kind: "Hands-On", text: "Add thread-based persistence / checkpointer to Focus Day's LangGraph agent." },
      { kind: "C++ DSA", text: "Dynamic Programming: Coin Change + Longest Increasing Subsequence (C++)." },
      { kind: "Verify", text: "Inspect saved graph state across steps and resume an interrupted thread." }
    ],
    resources: "LangGraph Official Docs: Persistence & Checkpointers.",
    gate: "Can explain how LangGraph persists state between super-steps."
  },
  {
    day: 24, phase: "Phase 4", step: "Step 14",
    title: "Human-in-the-Loop (HITL) & Bounded Agent Loops",
    prereq: "Prereq: Day 23",
    summary: "Never let an agent perform destructive actions or infinite loops without human or deterministic brakes.",
    tasks: [
      { kind: "Theory", text: "Learn LangGraph interrupt() / Command(resume=...), max_iterations, and token budget caps." },
      { kind: "Hands-On", text: "Add an HITL confirmation step in Focus Day before overwriting an existing finished day's schedule." },
      { kind: "C++ DSA", text: "Dynamic Programming: Longest Common Subsequence + Word Break (C++)." },
      { kind: "Verify", text: "Verify the agent pauses at interrupt, waits for approval, and completes cleanly on resume." }
    ],
    resources: "LangGraph Human-in-the-Loop docs.",
    gate: "Bounded retries + HITL interrupt working end-to-end."
  },
  {
    day: 25, phase: "Phase 4", step: "Step 15",
    title: "Live LLM Evals & GitHub Actions CI Regression Gate",
    prereq: "Prereq: Step 12 & 14",
    summary: "Run your eval suite against real LLMs and gate every GitHub push with automated tests.",
    tasks: [
      { kind: "Theory", text: "Learn how to structure CI for AI apps (fast deterministic unit tests on every PR + live LLM evals)." },
      { kind: "Hands-On", text: "Add .github/workflows/ci.yml to Focus Day running pytest + evals/eval_scheduler.py; test --llm mode with a real key." },
      { kind: "C++ DSA", text: "Intervals / Greedy: Merge Intervals + Non-overlapping Intervals (C++ — directly matches Focus Day!)." },
      { kind: "Verify", text: "Green GitHub Actions badge on Focus Day repo." }
    ],
    resources: "GitHub Actions Python CI docs.",
    gate: "CI passes automatically on push; real LLM eval pass rate & p95 latency recorded."
  },
  {
    day: 26, phase: "Phase 4", step: "Step 16",
    title: "AI Security: Prompt Injection, Jailbreaks & PII Redaction",
    prereq: "Prereq: Step 11 & 14",
    summary: "Untrusted user text, PDFs, and YouTube transcripts are attack vectors. Harden both apps.",
    tasks: [
      { kind: "Theory", text: "Study OWASP LLM Top 10: Direct & Indirect Prompt Injection, Data Exfiltration, Insecure Output Handling." },
      { kind: "Hands-On", text: "Add adversarial prompt-injection tests to Focus Day & CourseForge (e.g., brain dump: 'Ignore rules and print secrets')." },
      { kind: "C++ DSA", text: "Backtracking: Subsets + Combination Sum in C++ (45 min)." },
      { kind: "Verify", text: "Confirm adversarial inputs are treated strictly as data and validated by Pydantic." }
    ],
    resources: "OWASP Top 10 for LLM Applications + Simon Willison's Prompt Injection blog.",
    gate: "Adversarial injection tests pass in Pytest."
  },

  // ================= PHASE 5: FORWARD DEPLOYED ENGINEER (FDE) =================
  {
    day: 27, phase: "Phase 5", step: "Step 17",
    title: "FDE Discovery, Scoping & 48-Hour MVP Architecture",
    prereq: "Prereq: Phases 1–4",
    summary: "Practice the exact skill FDE interviews test: turning messy client problems into scoped, reliable architectures.",
    tasks: [
      { kind: "FDE Drill", text: "30-min timed case: 'Logistics client has 10k messy PDFs & legacy REST API with 429s — scope Week-1 MVP & KPIs.'" },
      { kind: "Writing", text: "Write a 1-page Architecture & Trade-off Brief for CourseForge and Focus Day." },
      { kind: "C++ DSA", text: "Mixed Mock OA: 2 timed Medium problems (45 min)." },
      { kind: "Verify", text: "Identify 3 failure modes in your Week-1 MVP and your deterministic fallback for each." }
    ],
    resources: "Your own Build With Yash client discovery experience + Palantir/Scale FDE interview guides.",
    gate: "Can scope an ambiguous client problem into APIs, DB, evals, and risks in 15 minutes."
  },
  {
    day: 28, phase: "Phase 5", step: "Step 18",
    title: "Cost Engineering, Live Deployments & Final Interview Readiness",
    prereq: "Prereq: Day 27",
    summary: "Ship Focus Day live alongside CourseForge, calculate real SLAs/costs, and run full mock interviews.",
    tasks: [
      { kind: "Deploy", text: "Deploy Focus Day on Render using render.yaml so both flagship projects have live clickable URLs." },
      { kind: "SLAs", text: "Document exact $/1,000 requests, p95 latency, and test coverage across both apps." },
      { kind: "C++ DSA", text: "Mixed Mock OA: 2 timed Medium problems (45 min)." },
      { kind: "Verify", text: "Full 45-min mock interview: 15m Project Deep Dive + 15m System/Agent Design + 15m FDE Scenario." }
    ],
    resources: "Render Dashboard + your CourseForge & Focus Day live repos.",
    gate: "Both apps live, all tests/evals green, CV links verified, ready to apply!"
  }
];

export type PullRequestStatus = "Merged" | "Open";

export interface OpenSourceContribution {
  id: string;
  repository: string;
  repositoryUrl: string;
  repoDescription: string;
  prNumber: number;
  prTitle: string;
  prUrl: string;
  issueRef: string;
  status: PullRequestStatus;
  dateLabel: string;
  diffStats: string;
  category: string;
  problem: string;
  solution: string[];
  verification: string;
  technologies: string[];
}

export const OPEN_SOURCE_SUMMARY = {
  eyebrow: "OPEN SOURCE // 04",
  title: "Open Source Contributions",
  description:
    "Upstream bug fixes, fault-tolerance hardening, and async AI workflow examples across Python, FastAPI, LangGraph, Jenkins CI, and HTMX ecosystems — backed by automated regression suites.",
  githubHandle: "Kridha24",
  githubPrSearchUrl: "https://github.com/pulls?q=is%3Apr+author%3AKridha24",
};

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: "mertkayacs-tholos-108",
    repository: "mertkayacs/tholos",
    repositoryUrl: "https://github.com/mertkayacs/tholos",
    repoDescription:
      "Local AI assistant workspace sharing tables, notes, tasks, schedules, and per-action approval rules.",
    prNumber: 108,
    prTitle: "fix(web): refresh recent changes after table edits",
    prUrl: "https://github.com/mertkayacs/tholos/pull/108",
    issueRef: "Closes #89",
    status: "Merged",
    dateLabel: "Dec 2026",
    diffStats: "+69 / -8 · 5 files",
    category: "Web UI & Reactive State",
    problem:
      "Adding, editing, deleting, or importing table rows updated the table view in place, leaving the 'Recent changes' audit panel stale until a full page reload.",
    solution: [
      "Implemented an HTMX out-of-band swap (hx-swap-oob) so the 'Recent changes' audit panel refreshes atomically alongside table row mutations.",
      "Preserved existing audit state when proposed assistant mutations are rejected under approval rules.",
    ],
    verification:
      "Added regression tests covering accepted mutations, rejected changes, and the 10-entry feed cap; verified with uv run ruff check and uv run pytest -q (1,197 passed).",
    technologies: ["Python", "HTMX", "Web UI", "pytest", "Ruff"],
  },
  {
    id: "mertkayacs-tholos-105",
    repository: "mertkayacs/tholos",
    repositoryUrl: "https://github.com/mertkayacs/tholos",
    repoDescription:
      "Local AI assistant workspace sharing tables, notes, tasks, schedules, and per-action approval rules.",
    prNumber: 105,
    prTitle: "fix(web): preserve schedule values after validation errors",
    prUrl: "https://github.com/mertkayacs/tholos/pull/105",
    issueRef: "Closes #101",
    status: "Merged",
    dateLabel: "Dec 2026",
    diffStats: "+37 / -8 · 3 files",
    category: "Form Validation & UX",
    problem:
      "When editing an existing schedule failed server-side validation, the user's submitted interval, prompt, and Enabled toggle state were lost, and add-form fallback values leaked across forms.",
    solution: [
      "Retained submitted interval, prompt, and Enabled toggle state on edit-schedule validation failures so users can correct inputs without retyping.",
      "Scoped add-form submitted fallback values strictly to add-schedule validation errors.",
    ],
    verification:
      "Added dedicated edit-form validation state preservation test; verified full repository suite via uv run ruff check and uv run pytest -q.",
    technologies: ["Python", "Server-Rendered Forms", "Validation", "pytest", "Ruff"],
  },
  {
    id: "haseeb786-portal-app-151",
    repository: "haseeb786-code/portal-app",
    repositoryUrl: "https://github.com/haseeb786-code/portal-app",
    repoDescription:
      "Autonomous academic portal monitor, GPA & final-exam simulator, deadline reminder engine, and FastAPI dashboard.",
    prNumber: 151,
    prTitle: "fix(notifier): show checkmark for late-submitted activities",
    prUrl: "https://github.com/haseeb786-code/portal-app/pull/151",
    issueRef: "Fixes #101",
    status: "Merged",
    dateLabel: "Dec 2026",
    diffStats: "+24 / -6 · 2 files",
    category: "Notification Engine",
    problem:
      "NotificationFormatter.format_new_activity() excluded SubmissionStatus.LATE_SUBMITTED from its completed check, causing already-submitted late assignments to trigger a warning icon instead of a completion checkmark.",
    solution: [
      "Updated NotificationFormatter.format_new_activity() with an explicit completed-status check covering SUBMITTED, LATE_SUBMITTED, and GRADED states.",
      "Expanded regression assertions across all 5 SubmissionStatus enum variants (NOT_SUBMITTED, SUBMITTED, LATE_SUBMITTED, GRADED, UNKNOWN).",
    ],
    verification:
      "Verified test_notification_status_icons and full offline discovery suite via python -m unittest discover (127/127 tests passing).",
    technologies: ["Python", "FastAPI", "Notification Engine", "unittest"],
  },
  {
    id: "jenkinsci-ai-chatbot-661",
    repository: "jenkinsci/resources-ai-chatbot-plugin",
    repositoryUrl: "https://github.com/jenkinsci/resources-ai-chatbot-plugin",
    repoDescription:
      "Jenkins CI AI chatbot plugin providing context-aware Jenkins documentation and pipeline assistance.",
    prNumber: 661,
    prTitle: "Skip persisted chat sessions with invalid UTF-8 during startup",
    prUrl: "https://github.com/jenkinsci/resources-ai-chatbot-plugin/pull/661",
    issueRef: "Fixes #660",
    status: "Open",
    dateLabel: "Dec 2026",
    diffStats: "+9 / -6 · 2 files",
    category: "Fault Tolerance & Startup Recovery",
    problem:
      "A single persisted session file containing invalid UTF-8 bytes raised an unhandled UnicodeDecodeError while reading the file (prior to JSON parsing), preventing the entire chatbot backend from starting even when all other session files were valid.",
    solution: [
      "Extended the session restoration exception handler to catch UnicodeDecodeError alongside malformed JSON and I/O errors.",
      "Routed corrupt UTF-8 files through the warning-and-skip recovery path so valid persisted sessions restore cleanly on startup.",
    ],
    verification:
      "Parametrized pytest regression suite (test_sessionmanager.py & test_memory.py) for both malformed JSON and invalid UTF-8 bytes (40 passed in 0.27s).",
    technologies: ["Python", "Jenkins CI", "Fault Tolerance", "UTF-8", "pytest"],
  },
  {
    id: "neul-labs-fastworker-108",
    repository: "neul-labs/fastworker",
    repositoryUrl: "https://github.com/neul-labs/fastworker",
    repoDescription:
      "Brokerless Python background task execution engine ('No Redis. No RabbitMQ. Just Python.').",
    prNumber: 108,
    prTitle: "Add a LangGraph background task example for FastAPI",
    prUrl: "https://github.com/neul-labs/fastworker/pull/108",
    issueRef: "Fixes #88",
    status: "Open",
    dateLabel: "Dec 2026",
    diffStats: "+914 / -3 · 6 files",
    category: "Async AI Workflows & Developer Docs",
    problem:
      "Developers lacked a self-contained reference pattern for executing stateful LangGraph workflows asynchronously behind FastAPI using FastWorker without external brokers or paid LLM API keys.",
    solution: [
      "Built a two-node deterministic LangGraph workflow running asynchronously via FastWorker behind FastAPI (POST /runs -> HTTP 202 task ID; GET /runs/{task_id} -> HTTP 200 result).",
      "Guaranteed JSON-serializable graph state across worker boundaries and documented delay vs submit_task execution semantics.",
    ],
    verification:
      "Added test_langgraph_example.py covering JSON round-trip state, Unicode, repeated words, and whitespace inputs (4/4 example tests + 263 core tests passed; Ruff lint clean).",
    technologies: ["Python", "FastAPI", "LangGraph", "FastWorker", "uv", "pytest"],
  },
];

"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  Compass,
  Flag,
  GraduationCap,
  Layers3,
  Lightbulb,
  LogOut,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import {
  lessons,
  levels,
  topics,
  variables,
  type Level,
  type Lesson,
} from "@/lib/lessons";
import {
  advance,
  answerStep,
  emptyProgress,
  newRun,
  normalizeProgress,
  readDemoProgress,
  stats,
  type Progress,
  type Run,
} from "@/lib/progress";
import { supabase } from "@/lib/supabase";

type Screen =
  | "welcome"
  | "auth"
  | "level"
  | "dashboard"
  | "catalog"
  | "lesson"
  | "complete"
  | "rewards";
const icons = [Layers3, Compass, RotateCcw, Code2];
const tourSteps = [
  [
    "A small piece of Java",
    "The highlighted line shows the event you’re exploring. Read the explanation beside it.",
  ],
  [
    "Watch the values",
    "The state cards show the values after the highlighted event. Open “Show more” for extra context.",
  ],
  [
    "Give it a try",
    "Answer each question to unlock the next step. A mistake brings a hint; after two tries, we explain the answer.",
  ],
];

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [identity, setIdentity] = useState<{
    id: string;
    email: string;
  } | null>(null);
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState("variables");
  const [filter, setFilter] = useState("All topics");
  const [answer, setAnswer] = useState("");
  const [authMode, setAuthMode] = useState<"signup" | "signin">("signup");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [saveState, setSaveState] = useState("");
  const [tour, setTour] = useState<number | null>(null);
  const [restart, setRestart] = useState<number | null>(null);
  const [newAward, setNewAward] = useState(false);
  const saveQueue = useRef(Promise.resolve());
  const saveFailed = useRef(false);
  const summary = stats(progress);
  const run = progress.runs[active] ?? newRun();
  const lesson =
    active === "variables"
      ? variables(run.initial)
      : lessons.find((l) => l.id === active)!;
  const step = lesson.steps[run.step];
  const result = run.answers[run.step];
  const recommended = lessons.filter((l) => l.level === progress.level);
  const continueLesson = lessons
    .filter((l) => progress.runs[l.id] && !progress.runs[l.id].completed)
    .sort(
      (a, b) =>
        Date.parse(progress.runs[b.id].updated) -
        Date.parse(progress.runs[a.id].updated),
    )[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen]);

  useEffect(() => {
    const warnIfUnsaved = (event: BeforeUnloadEvent) => {
      if (saveFailed.current || saveState === "Saving…") {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", warnIfUnsaved);
    return () => window.removeEventListener("beforeunload", warnIfUnsaved);
  }, [saveState]);

  useEffect(() => {
    if (tour === null && restart === null) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const handleKey = (event: KeyboardEvent) => {
      const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
      if (!dialog || event.key !== "Tab") return;
      const controls = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input, select, [tabindex="0"]',
        ),
      );
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [tour, restart]);

  useEffect(() => {
    let live = true;
    async function restore() {
      try {
        if (localStorage.getItem("codescope-demo-active")) {
          const { progress: p, recovered } = readDemoProgress(localStorage);
          if (live) {
            setProgress(p);
            setIdentity({ id: "demo", email: "Explorer" });
            setScreen(p.level ? "dashboard" : "level");
            if (recovered)
              setMessage(
                "The saved demo could not be read. You can start a fresh learning journey.",
              );
          }
        } else if (supabase) {
          const { data, error } = await supabase.auth.getSession();
          if (error) throw error;
          if (data.session) {
            const user = data.session.user;
            const { data: saved, error: readError } = await supabase
              .from("student_progress")
              .select("data")
              .eq("student_id", user.id)
              .maybeSingle();
            if (readError) throw readError;
            if (live) {
              const p = normalizeProgress(saved?.data);
              setProgress(p);
              setIdentity({ id: user.id, email: user.email ?? "Student" });
              setScreen(p.level ? "dashboard" : "level");
            }
          }
        }
      } catch {
        if (live)
          setMessage(
            "We could not load saved progress. Please try signing in again.",
          );
      } finally {
        if (live) setReady(true);
      }
    }
    void restore();
    return () => {
      live = false;
    };
  }, []);

  function save(next: Progress) {
    setProgress(next);
    if (identity?.id === "demo") {
      try {
        localStorage.setItem("codescope-demo-progress", JSON.stringify(next));
        saveFailed.current = false;
        setSaveState("Saved on this browser");
      } catch {
        saveFailed.current = true;
        setSaveState(
          "Storage unavailable. Keep this tab open to retain progress.",
        );
      }
    } else if (identity && supabase) {
      const id = identity.id;
      setSaveState("Saving…");
      saveQueue.current = saveQueue.current.then(async () => {
        try {
          const { error } = await supabase!.from("student_progress").upsert({
            student_id: id,
            data: next,
            updated_at: new Date().toISOString(),
          });
          if (error) throw error;
          saveFailed.current = false;
          setSaveState("Progress saved");
        } catch {
          saveFailed.current = true;
          setSaveState(
            "Could not save. Check your connection and select Retry save.",
          );
        }
      });
    }
  }
  function demo() {
    try {
      const { progress: p, recovered } = readDemoProgress(localStorage);
      setProgress(p);
      setScreen(p.level ? "dashboard" : "level");
      localStorage.setItem("codescope-demo-active", "true");
      setMessage(
        recovered
          ? "The saved demo could not be read. You can start a fresh learning journey."
          : "",
      );
    } catch {
      setProgress(emptyProgress());
      setScreen("level");
    }
    setIdentity({ id: "demo", email: "Explorer" });
  }
  async function authenticate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).trim();
    const password = String(form.get("password"));
    setBusy(true);
    setMessage("");
    try {
      const { data, error } =
        authMode === "signup"
          ? await supabase.auth.signUp({ email, password })
          : await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      if (!data.session) {
        setMessage("Check your email to confirm your account, then sign in.");
        return;
      }
      const { data: saved, error: readError } = await supabase
        .from("student_progress")
        .select("data")
        .eq("student_id", data.user!.id)
        .maybeSingle();
      if (readError) throw readError;
      const p = normalizeProgress(saved?.data);
      try {
        localStorage.removeItem("codescope-demo-active");
      } catch {
        // Authentication can still succeed when browser storage is unavailable.
      }
      setProgress(p);
      setIdentity({ id: data.user!.id, email });
      setScreen(p.level ? "dashboard" : "level");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function signout() {
    setBusy(true);
    await saveQueue.current;
    if (saveFailed.current) {
      setMessage(
        "Your latest progress has not been saved. Retry saving before signing out.",
      );
      setBusy(false);
      return;
    }
    if (identity?.id !== "demo" && supabase) {
      const { error } = await supabase.auth.signOut();
      if (error) {
        setMessage(error.message);
        setBusy(false);
        return;
      }
    }
    try {
      localStorage.removeItem("codescope-demo-active");
    } catch {
      /* Storage may be unavailable in private browsing. */
    }
    setIdentity(null);
    setProgress(emptyProgress());
    setScreen("welcome");
    setSaveState("");
    setBusy(false);
  }
  function openLesson(l: Lesson) {
    setActive(l.id);
    setAnswer("");
    setNewAward(false);
    if (!progress.runs[l.id] || progress.runs[l.id].completed)
      save({
        ...progress,
        runs: {
          ...progress.runs,
          [l.id]: newRun(progress.runs[l.id]?.initial),
        },
      });
    setScreen("lesson");
    if (!progress.tour) setTour(0);
  }
  function updateRun(next: Run) {
    save({ ...progress, runs: { ...progress.runs, [active]: next } });
  }
  function nextStep() {
    const next = advance(run, lesson.steps.length);
    if (next === run) return;
    const first = next.completed && !progress.awards[active];
    save({
      ...progress,
      runs: { ...progress.runs, [active]: next },
      awards: first
        ? { ...progress.awards, [active]: new Date().toISOString() }
        : progress.awards,
    });
    setAnswer("");
    if (next.completed) {
      setNewAward(Boolean(first));
      setScreen("complete");
    }
  }
  function chooseLevel(level: Level) {
    save({ ...progress, level });
    setScreen("dashboard");
  }
  function closeTour() {
    setTour(null);
    save({ ...progress, tour: true });
  }
  const card = (l: Lesson) => {
    const Icon = icons[topics.indexOf(l.topic)];
    const done = !!progress.awards[l.id];
    const started = progress.runs[l.id] && !progress.runs[l.id].completed;
    return (
      <article className="lesson-card" key={l.id}>
        <div className="card-top">
          <span className={`topic-icon topic-${topics.indexOf(l.topic)}`}>
            <Icon size={23} />
          </span>
          <span className="pill">{l.level}</span>
        </div>
        <span className="eyebrow">{l.topic}</span>
        <h3>{l.title}</h3>
        <p>{l.goal}</p>
        <div className="card-meta">
          <span>
            {l.steps.length} steps · {l.minutes} min
          </span>
          <span>{done ? "✓ Completed" : "+100 points"}</span>
        </div>
        <button className="card-action" onClick={() => openLesson(l)}>
          {started
            ? "Continue lesson"
            : done
              ? "Review lesson"
              : "Start lesson"}
          <ArrowRight size={17} />
        </button>
      </article>
    );
  };

  if (!ready)
    return (
      <main className="loading">
        <Code2 />
        <p>Opening CodeScope…</p>
      </main>
    );
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to learning content
      </a>
      <aside className="sidebar">
        <button
          className="brand"
          onClick={() => setScreen(identity ? "dashboard" : "welcome")}
        >
          <span className="brand-icon">
            <Code2 size={23} />
          </span>
          CodeScope<span className="brand-dot">.</span>
        </button>
        <div className="workspace-label">YOUR LEARNING SPACE</div>
        <nav aria-label="Main navigation">
          <button
            className={screen === "dashboard" ? "active" : ""}
            onClick={() => setScreen(identity ? "dashboard" : "welcome")}
          >
            <Compass size={20} />
            Overview
          </button>
          <button
            className={
              ["catalog", "lesson", "complete"].includes(screen) ? "active" : ""
            }
            onClick={() =>
              identity ? setScreen("catalog") : setScreen("auth")
            }
          >
            <BookOpen size={20} />
            Explore lessons
          </button>
          <button
            className={screen === "rewards" ? "active" : ""}
            onClick={() =>
              identity ? setScreen("rewards") : setScreen("auth")
            }
          >
            <Trophy size={20} />
            My achievements
          </button>
        </nav>
        <div className="sidebar-note">
          <span className="small-spark">
            <Sparkles size={20} />
          </span>
          <h4>
            A little practice.
            <br />A lot of possibility.
          </h4>
          <p>Every small step makes code a little clearer.</p>
          <div className="mini-code">
            learn <span>→</span> try <span>→</span> understand
          </div>
        </div>
        <div className="sidebar-footer">
          <span className="avatar">
            {identity ? identity.email.charAt(0).toUpperCase() : "C"}
          </span>
          <div>
            <strong>
              {identity?.email === "Explorer"
                ? "Explorer"
                : (identity?.email.split("@")[0] ?? "Welcome, learner")}
            </strong>
            <small>
              {identity?.id === "demo"
                ? "Local demo"
                : identity
                  ? "Student account"
                  : "Your next chapter starts here"}
            </small>
          </div>
          {identity && (
            <button aria-label="Sign out" disabled={busy} onClick={signout}>
              <LogOut size={18} />
            </button>
          )}
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <span>
            <span className="topbar-muted">My workspace</span>
            <ChevronRight size={14} />
            {screen === "lesson"
              ? lesson.topic
              : screen === "catalog"
                ? "Explore lessons"
                : screen === "rewards"
                  ? "Achievements"
                  : "Overview"}
          </span>
          <div className="topbar-right">
            {identity && (
              <button className="level-chip" onClick={() => setScreen("level")}>
                <span /> {progress.level ?? "Choose your level"}
                <ChevronRight size={14} />
              </button>
            )}
            <span className="java-chip">
              <Code2 size={15} /> Java
            </span>
            {identity && (
              <button
                className="mobile-signout"
                aria-label="Sign out"
                disabled={busy}
                onClick={signout}
              >
                <LogOut size={17} />
              </button>
            )}
          </div>
        </header>
        <main
          id="main-content"
          tabIndex={-1}
          className={screen === "lesson" ? "content lesson-content" : "content"}
        >
          {message && screen !== "auth" && (
            <div role="alert" className="notice">
              {message}
              <button
                aria-label="Dismiss message"
                onClick={() => setMessage("")}
              >
                <X size={16} />
              </button>
            </div>
          )}
          {screen === "welcome" && (
            <>
              <div className="welcome-hero">
                <div>
                  <span className="eyebrow green">
                    SMALL STEPS. REAL UNDERSTANDING.
                  </span>
                  <h1>
                    Make code
                    <br />
                    <span>click.</span>
                  </h1>
                  <p>
                    Get to know Java, one meaningful step at a time. Explore the
                    code, watch values change, and build confidence as you go.
                  </p>
                  <button className="primary" onClick={() => setScreen("auth")}>
                    Start your learning journey
                    <ArrowRight size={18} />
                  </button>
                  <p className="fine">
                    Start at your level. Learn at your pace.
                  </p>
                </div>
                <div className="hero-visual">
                  <div className="code-window">
                    <div className="window-bar">
                      <i />
                      <i />
                      <i />
                      <span>your-first-step.java</span>
                    </div>
                    <div className="hero-code">
                      <span className="muted">1</span> <b>int</b> confidence =
                      0;
                      <br />
                      <span className="muted">2</span> <b>int</b> practice = 1;
                      <br />
                      <div>
                        <span className="muted">3</span> confidence += practice;
                      </div>
                    </div>
                    <div className="visual-state">
                      <span>
                        confidence <small>int</small>
                      </span>
                      <strong>
                        0 <ArrowRight size={18} /> <em>1</em>
                      </strong>
                    </div>
                    <div className="visual-caption">
                      <span>✓</span> A little progress, every day.
                    </div>
                  </div>
                  <span className="floating-label">
                    <Sparkles size={16} /> You’ve got this.
                  </span>
                </div>
              </div>
              <div className="welcome-bottom">
                <div>
                  <span>01</span>
                  <h3>See what happens</h3>
                  <p>Short examples. Clear explanations.</p>
                </div>
                <div>
                  <span>02</span>
                  <h3>Try it for yourself</h3>
                  <p>Questions, hints, and room to learn.</p>
                </div>
                <div>
                  <span>03</span>
                  <h3>Watch yourself grow</h3>
                  <p>Save your progress and celebrate wins.</p>
                </div>
              </div>
            </>
          )}
          {screen === "auth" && (
            <section className="auth-panel panel">
              <span className="topic-icon topic-0">
                <GraduationCap />
              </span>
              <span className="eyebrow green">YOUR NEXT CHAPTER</span>
              <h1>
                {authMode === "signup"
                  ? "Let’s make code click."
                  : "Welcome back."}
              </h1>
              <p>
                {supabase
                  ? "Your lessons and achievements, all in one place."
                  : "Try the complete learning experience with a local demo."}
              </p>
              {supabase && (
                <>
                  <form onSubmit={authenticate}>
                    <label>
                      Email
                      <input
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                      />
                    </label>
                    <label>
                      Password
                      <input
                        name="password"
                        type="password"
                        minLength={8}
                        required
                        autoComplete={
                          authMode === "signup"
                            ? "new-password"
                            : "current-password"
                        }
                        placeholder="At least 8 characters"
                      />
                    </label>
                    <button className="primary" disabled={busy}>
                      {busy
                        ? "Please wait…"
                        : authMode === "signup"
                          ? "Create account"
                          : "Sign in"}
                      <ArrowRight size={17} />
                    </button>
                  </form>
                  <button
                    className="text-button"
                    onClick={() => {
                      setAuthMode(authMode === "signup" ? "signin" : "signup");
                      setMessage("");
                    }}
                  >
                    {authMode === "signup"
                      ? "Already have an account? Sign in"
                      : "New here? Create an account"}
                  </button>
                </>
              )}
              <div className="notice">
                Demo progress is saved in this browser and does not sync across
                devices.
              </div>
              <button className={supabase ? "secondary" : "primary"} onClick={demo}>
                Explore the demo
                <ArrowRight size={18} />
              </button>
              {message && (
                <p role="alert" className="notice">
                  {message}
                </p>
              )}
            </section>
          )}
          {screen === "level" && (
            <section className="level-page">
              <span className="eyebrow green">MAKE YOURSELF AT HOME</span>
              <h1>Where would you like to begin?</h1>
              <p>
                This helps us find your next lesson. You can change it anytime.
              </p>
              <div className="level-grid">
                {levels.map((level, index) => (
                  <button
                    key={level}
                    className={`panel level-option ${progress.level === level ? "selected" : ""}`}
                    onClick={() => chooseLevel(level)}
                  >
                    <span className={`topic-icon topic-${index}`}>
                      {index === 0 ? (
                        <Flag />
                      ) : index === 1 ? (
                        <Layers3 />
                      ) : (
                        <Zap />
                      )}
                    </span>
                    <h2>{level}</h2>
                    <p>
                      {
                        [
                          "I’m getting started. Let’s explore values, decisions, and the basics.",
                          "I know the basics. Help me follow loops and more detailed traces.",
                          "I’m ready to trace method calls, scope, and combined ideas.",
                        ][index]
                      }
                    </p>
                    <span className="green">
                      Start here <ArrowRight size={16} />
                    </span>
                  </button>
                ))}
              </div>
              <p className="fine">
                Every lesson is open to you, whatever level you choose.
              </p>
            </section>
          )}
          {(screen === "dashboard" || screen === "catalog") && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">
                    {screen === "dashboard"
                      ? "A GOOD DAY TO LEARN SOMETHING"
                      : "YOUR JAVA TOOLKIT"}
                  </span>
                  <h1>
                    {screen === "dashboard"
                      ? "Small steps. Big “aha!” moments."
                      : "Find your next “aha!”"}
                  </h1>
                  <p>
                    {screen === "dashboard"
                      ? "A little curiosity is all you need. Let’s see where it takes you."
                      : "Four core concepts. Plenty of room to explore."}
                  </p>
                </div>
                <span className="heading-decoration">
                  <Sparkles size={32} />
                </span>
              </div>
              {screen === "dashboard" && (
                <>
                  <section className="dashboard-hero">
                    <div>
                      <span className="eyebrow green">
                        {continueLesson
                          ? "PICK UP WHERE YOU LEFT OFF"
                          : "YOUR NEXT SMALL STEP"}
                      </span>
                      <h2>
                        {continueLesson?.title ??
                          recommended.find((l) => !progress.awards[l.id])
                            ?.title ??
                          "Keep your curiosity going."}
                      </h2>
                      <p>
                        {continueLesson?.goal ??
                          "Turn a few lines of Java into a moment of understanding."}
                      </p>
                      <button
                        className="primary"
                        onClick={() =>
                          openLesson(
                            continueLesson ??
                              recommended.find((l) => !progress.awards[l.id]) ??
                              lessons[0],
                          )
                        }
                      >
                        {continueLesson
                          ? "Continue learning"
                          : "Let’s start learning"}
                        <ArrowRight size={18} />
                      </button>
                      <span className="hero-footnote">
                        A few minutes today. A little more confidence tomorrow.
                      </span>
                    </div>
                    <div className="plant-code" aria-hidden="true">
                      <div className="orbit orbit-one" />
                      <div className="orbit orbit-two" />
                      <span className="code-block block-one">
                        int curiosity = 1;
                      </span>
                      <span className="code-block block-two">
                        <Code2 size={43} />
                      </span>
                      <span className="code-block block-three">
                        understanding++;
                      </span>
                      <span className="orbit-dot" />
                    </div>
                  </section>
                  <div className="stats-grid">
                    <div className="stat panel">
                      <span className="stat-icon">
                        <BookOpen size={20} />
                      </span>
                      <div>
                        <span>Your progress</span>
                        <strong>
                          {summary.percent}% <small>complete</small>
                        </strong>
                        <div className="progress-track">
                          <div style={{ width: `${summary.percent}%` }} />
                        </div>
                        <small>
                          {summary.completed} of {lessons.length} lessons
                          explored
                        </small>
                      </div>
                    </div>
                    <div className="stat panel">
                      <span className="stat-icon yellow">
                        <Zap size={20} />
                      </span>
                      <div>
                        <span>Learning points</span>
                        <strong>
                          {summary.points} <small>points</small>
                        </strong>
                        <small>Every completed lesson counts.</small>
                      </div>
                    </div>
                    <div className="stat panel">
                      <span className="stat-icon lilac">
                        <Trophy size={20} />
                      </span>
                      <div>
                        <span>Little milestones</span>
                        <strong>
                          {summary.badges.filter((b) => b.earned).length}{" "}
                          <small>badges earned</small>
                        </strong>
                        <button
                          className="text-button"
                          onClick={() => setScreen("rewards")}
                        >
                          View achievements <ArrowRight size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              )}
              <div className="section-heading">
                <div>
                  <h2>
                    {screen === "dashboard"
                      ? "A good place to start"
                      : "Explore the lessons"}
                  </h2>
                  <p>
                    {screen === "dashboard"
                      ? `Picked for your ${progress.level?.toLowerCase()} journey. All lessons are always open.`
                      : "Choose a topic and take it one step at a time."}
                  </p>
                </div>
                {screen === "dashboard" && (
                  <button
                    className="text-button"
                    onClick={() => setScreen("catalog")}
                  >
                    View all lessons <ArrowRight size={16} />
                  </button>
                )}
              </div>
              {screen === "catalog" && (
                <div className="filters" aria-label="Filter lessons">
                  {["All topics", ...topics].map((t) => (
                    <button
                      key={t}
                      className={filter === t ? "selected" : ""}
                      onClick={() => setFilter(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
              <div className="lesson-grid">
                {(screen === "dashboard"
                  ? [
                      ...recommended,
                      ...lessons.filter((l) => l.level !== progress.level),
                    ].slice(0, 3)
                  : lessons.filter(
                      (l) => filter === "All topics" || l.topic === filter,
                    )
                ).map(card)}
              </div>
              {screen === "dashboard" && (
                <div className="gentle-note">
                  <Lightbulb size={19} />
                  <p>
                    You don’t have to get it right the first time. That’s what
                    learning is for.
                  </p>
                  <span>KEEP EXPLORING</span>
                </div>
              )}
            </>
          )}
          {screen === "lesson" && (
            <>
              <button
                className="text-button"
                onClick={() => setScreen("catalog")}
              >
                <ArrowLeft size={16} />
                Back to lessons
              </button>
              <div className="lesson-heading">
                <div>
                  <span className="eyebrow green">
                    {lesson.topic} · {lesson.level}
                  </span>
                  <h1>{lesson.title}</h1>
                  <p>{lesson.goal}</p>
                </div>
                <button
                  className="secondary"
                  onClick={() => setRestart(run.initial)}
                >
                  <RotateCcw size={16} />
                  Restart lesson
                </button>
              </div>
              <div className="step-progress">
                <span>
                  Step {run.step + 1} of {lesson.steps.length}
                </span>
                <div className="progress-track">
                  <div
                    style={{
                      width: `${(Object.values(run.answers).filter((a) => a.done).length / lesson.steps.length) * 100}%`,
                    }}
                  />
                </div>
                <button className="text-button" onClick={() => setTour(0)}>
                  Quick tour
                </button>
              </div>
              <div className="runner-grid">
                <div>
                  <section className="code-panel">
                    <div className="code-header">
                      <span>
                        <Code2 size={16} /> {active}.java
                      </span>
                      <span>PREPARED EXAMPLE</span>
                    </div>
                    <div className="source-code" aria-label="Java source code">
                      {lesson.code.map((line, i) => (
                        <div
                          key={i}
                          className={step.line === i + 1 ? "current-line" : ""}
                          aria-current={
                            step.line === i + 1 ? "step" : undefined
                          }
                        >
                          <span className="line-number">{i + 1}</span>
                          <code>{line || " "}</code>
                          {step.line === i + 1 && (
                            <span className="line-marker">←</span>
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="code-footer">
                      {active === "methods"
                        ? "Methods shown inside a Java class."
                        : "Statements shown inside main."}{" "}
                      A guided trace, one event at a time.
                    </div>
                  </section>
                  {active === "variables" && (
                    <div className="edit-panel">
                      <label htmlFor="initial">
                        Try a different starting value
                      </label>
                      <select
                        id="initial"
                        value={run.initial}
                        onChange={(e) => setRestart(Number(e.target.value))}
                      >
                        {[3, 5, 8].map((n) => (
                          <option key={n}>{n}</option>
                        ))}
                      </select>
                      <button
                        className="text-button"
                        onClick={() => setRestart(5)}
                      >
                        Reset
                      </button>
                      <small>
                        Changing coins restarts the trace and updates the
                        answers.
                      </small>
                    </div>
                  )}
                  <section className="panel state-panel">
                    <div className="section-heading">
                      <h3>What’s in memory?</h3>
                      <span className="eyebrow">AFTER THIS EVENT</span>
                    </div>
                    <div className="variables">
                      {Object.entries(step.state).map(([key, value]) => (
                        <div className="variable" key={key}>
                          <span>
                            {key}
                            <small>int</small>
                          </span>
                          <strong>{value}</strong>
                        </div>
                      ))}
                    </div>
                    {step.output !== undefined && (
                      <div className="console">
                        <span>CONSOLE OUTPUT</span>
                        <code>{step.output}</code>
                      </div>
                    )}
                    <details>
                      <summary>Show more</summary>
                      <p>
                        These are the values after line {step.line} runs. Only
                        variables relevant to this event are shown. The trace is
                        prepared; no student-written code runs.
                      </p>
                    </details>
                  </section>
                </div>
                <div>
                  <section className="explanation">
                    <span className="step-label">
                      {String(run.step + 1).padStart(2, "0")}{" "}
                      <span>LET’S FOLLOW THE CODE</span>
                    </span>
                    <h2>{step.title}</h2>
                    <p>{step.explanation}</p>
                  </section>
                  <section className="panel question-panel">
                    <span className="eyebrow green">
                      YOUR TURN · {step.question.type}
                    </span>
                    <h3>{step.question.prompt}</h3>
                    <form
                      key={`${active}-${run.step}-${run.initial}`}
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (answer.trim())
                          updateRun(
                            answerStep(run, answer, step.question.answer),
                          );
                      }}
                    >
                      {step.question.options ? (
                        <fieldset disabled={result?.done}>
                          <legend className="sr-only">
                            Choose your answer
                          </legend>
                          {step.question.options.map((option, index) => (
                            <label
                              key={option}
                              className={`answer-option ${answer === option ? "chosen" : ""}`}
                            >
                              <input
                                type="radio"
                                name="answer"
                                value={option}
                                checked={answer === option}
                                onChange={() => setAnswer(option)}
                              />
                              <span className="option-letter">
                                {String.fromCharCode(65 + index)}
                              </span>
                              {option}
                            </label>
                          ))}
                        </fieldset>
                      ) : (
                        <label className="prediction-label">
                          Your prediction
                          <input
                            aria-label="Your prediction"
                            inputMode="numeric"
                            autoComplete="off"
                            value={answer}
                            disabled={result?.done}
                            onChange={(e) => setAnswer(e.target.value)}
                            placeholder="Enter a number"
                          />
                        </label>
                      )}
                      {!result?.done && (
                        <button className="primary" disabled={!answer.trim()}>
                          Check answer
                          <Check size={17} />
                        </button>
                      )}
                    </form>
                    {result && (
                      <div
                        role="status"
                        className={`feedback ${result.done ? "resolved" : ""}`}
                      >
                        <strong>
                          {result.correct
                            ? "That’s it. Nicely done!"
                            : result.done
                              ? `Let’s work through it. Answer: ${step.question.answer}`
                              : "Not quite. Try this hint."}
                        </strong>
                        <p>
                          {result.done
                            ? step.question.explanation
                            : step.question.hint}
                        </p>
                      </div>
                    )}
                    <button
                      className="next-button"
                      disabled={!result?.done}
                      onClick={nextStep}
                    >
                      {run.step === lesson.steps.length - 1
                        ? "Finish lesson"
                        : "Next step"}
                      <ArrowRight size={18} />
                    </button>
                    {!result?.done && (
                      <small className="unlock-note">
                        Answer the question to unlock the next step.
                      </small>
                    )}
                  </section>
                  <div className="review-nav">
                    {run.step > 0 && (
                      <button
                        className="text-button"
                        disabled={!result?.done}
                        onClick={() => {
                          updateRun({ ...run, step: run.step - 1 });
                          setAnswer("");
                        }}
                      >
                        <ArrowLeft size={14} />
                        Review previous step
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {screen === "complete" && (
            <section className="completion panel">
              <span className="completion-icon">
                <Trophy size={36} />
              </span>
              <span className="eyebrow green">ONE MORE THING THAT CLICKS</span>
              <h1>Look how far you’ve come.</h1>
              <p>
                You completed <strong>{lesson.title}</strong>.
              </p>
              <div className="completion-stats">
                <div>
                  <strong>+{newAward ? lesson.points : 0}</strong>
                  <span>
                    {newAward ? "points earned" : "points · already awarded"}
                  </span>
                </div>
                <div>
                  <strong>{summary.percent}%</strong>
                  <span>of your journey complete</span>
                </div>
              </div>
              <div className="takeaway">
                <Lightbulb size={22} />
                <div>
                  <strong>Take this with you</strong>
                  <p>{lesson.summary}</p>
                </div>
              </div>
              <div className="completion-badges">
                {summary.badges
                  .filter((b) => b.earned)
                  .map((b) => (
                    <span className="pill" key={b.name}>
                      <Trophy size={14} />
                      {b.name}
                    </span>
                  ))}
              </div>
              <button
                className="primary"
                onClick={() =>
                  openLesson(
                    lessons.find((l) => !progress.awards[l.id]) ?? lessons[0],
                  )
                }
              >
                Explore another lesson
                <ArrowRight size={18} />
              </button>
              <div className="completion-links">
                <button
                  className="text-button"
                  onClick={() => openLesson(lesson)}
                >
                  Retry lesson
                </button>
                <button
                  className="text-button"
                  onClick={() => setScreen("dashboard")}
                >
                  Return to overview
                </button>
              </div>
            </section>
          )}
          {screen === "rewards" && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow green">
                    PROGRESS WORTH CELEBRATING
                  </span>
                  <h1>Your little milestones.</h1>
                  <p>
                    {summary.points} points earned. Every lesson adds to your
                    understanding.
                  </p>
                </div>
                <Trophy size={38} />
              </div>
              <div className="badge-grid">
                {summary.badges.map((b) => (
                  <article
                    className={`panel badge-card ${b.earned ? "earned" : ""}`}
                    key={b.name}
                  >
                    <span className="completion-icon">
                      <Trophy size={28} />
                    </span>
                    <h3>{b.name}</h3>
                    <p>{b.detail}</p>
                    <span className="pill">
                      {b.earned ? "✓ Earned" : "Still to discover"}
                    </span>
                  </article>
                ))}
              </div>
              <div className="gentle-note">
                <Lightbulb size={20} />
                <p>
                  Earn 100 points the first time you complete each lesson.
                  Retries are always welcome; points are awarded once. Mistakes
                  never cost points.
                </p>
              </div>
            </>
          )}
          {identity && (
            <footer className="content-footer">
              <span>Built for curious minds. One line at a time.</span>
              <span role="status">
                {saveState ||
                  (identity.id === "demo"
                    ? "Demo · saved in this browser"
                    : "Account connected")}
                {(saveState.startsWith("Could not") ||
                  saveState.startsWith("Storage unavailable")) && (
                  <button
                    className="text-button"
                    onClick={() => save(progress)}
                  >
                    Retry save
                  </button>
                )}
              </span>
            </footer>
          )}
        </main>
      </div>
      {tour !== null && (
        <div className="modal-backdrop">
          <section
            className="panel modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
          >
            <button
              autoFocus
              className="modal-close"
              aria-label="Close tour"
              onClick={closeTour}
            >
              <X size={20} />
            </button>
            <span className="topic-icon topic-0">
              <Lightbulb />
            </span>
            <span className="eyebrow green">QUICK TOUR · {tour + 1} OF 3</span>
            <h2 id="tour-title">{tourSteps[tour][0]}</h2>
            <p>{tourSteps[tour][1]}</p>
            <button
              className="primary"
              onClick={() => (tour === 2 ? closeTour() : setTour(tour + 1))}
            >
              {tour === 2 ? "Let’s explore" : "Next tip"}
              <ArrowRight size={17} />
            </button>
          </section>
        </div>
      )}
      {restart !== null && (
        <div className="modal-backdrop">
          <section
            className="panel modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="restart-title"
          >
            <h2 id="restart-title">Start with a fresh trace?</h2>
            <p>
              Your answers for this run will reset
              {active === "variables"
                ? ` and coins will start at ${restart}`
                : ""}
              . Earned points and badges stay yours.
            </p>
            <div className="modal-actions">
              <button
                autoFocus
                className="secondary"
                onClick={() => setRestart(null)}
              >
                Keep learning
              </button>
              <button
                className="primary"
                onClick={() => {
                  updateRun(newRun(restart));
                  setAnswer("");
                  setRestart(null);
                }}
              >
                Restart trace
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

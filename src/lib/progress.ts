import { lessons, levels, type Level } from "./lessons";
export type Answer = { attempts: number; done: boolean; correct: boolean };
export type Run = {
  step: number;
  initial: number;
  answers: Record<number, Answer>;
  completed: boolean;
  updated: string;
};
export type Progress = {
  level: Level | null;
  tour: boolean;
  runs: Record<string, Run>;
  awards: Record<string, string>;
};
export const emptyProgress = (): Progress => ({
  level: null,
  tour: false,
  runs: {},
  awards: {},
});
export const newRun = (initial = 5): Run => ({
  step: 0,
  initial,
  answers: {},
  completed: false,
  updated: new Date().toISOString(),
});

// Browser storage and database JSON are untrusted input, including older versions.
// Preserve valid records while discarding only malformed fields.
export function normalizeProgress(value: unknown): Progress {
  const clean = emptyProgress();
  const record = (input: unknown): input is Record<string, unknown> =>
    typeof input === "object" && input !== null && !Array.isArray(input);
  if (!record(value)) return clean;
  if (levels.includes(value.level as Level)) clean.level = value.level as Level;
  clean.tour = value.tour === true;
  for (const lesson of lessons) {
    if (
      record(value.awards) &&
      typeof value.awards[lesson.id] === "string" &&
      Number.isFinite(Date.parse(value.awards[lesson.id] as string))
    ) {
      clean.awards[lesson.id] = value.awards[lesson.id] as string;
    }
    const stored = record(value.runs) ? value.runs[lesson.id] : null;
    if (!record(stored)) continue;
    const run = newRun(
      [3, 5, 8].includes(stored.initial as number)
        ? (stored.initial as number)
        : 5,
    );
    if (
      typeof stored.updated === "string" &&
      Number.isFinite(Date.parse(stored.updated))
    )
      run.updated = stored.updated;
    // Only a contiguous sequence can be complete; a later answer cannot bypass a gap.
    let firstUnresolved = lesson.steps.length;
    for (let index = 0; index < lesson.steps.length; index++) {
      const answer = record(stored.answers) ? stored.answers[index] : null;
      if (
        record(answer) &&
        Number.isInteger(answer.attempts) &&
        (answer.attempts as number) >= 1 &&
        (answer.attempts as number) <= 2
      ) {
        const correct = answer.correct === true;
        run.answers[index] = {
          attempts: answer.attempts as number,
          correct,
          done: correct || answer.attempts === 2,
        };
      }
      if (!run.answers[index]?.done) {
        firstUnresolved = index;
        break;
      }
    }
    const requestedStep = Number.isInteger(stored.step)
      ? (stored.step as number)
      : 0;
    run.step = Math.max(
      0,
      Math.min(requestedStep, firstUnresolved, lesson.steps.length - 1),
    );
    run.completed =
      stored.completed === true && firstUnresolved === lesson.steps.length;
    clean.runs[lesson.id] = run;
  }
  return clean;
}

export function readDemoProgress(storage: Pick<Storage, "getItem">): {
  progress: Progress;
  recovered: boolean;
} {
  try {
    const raw = storage.getItem("codescope-demo-progress");
    const value: unknown = raw ? JSON.parse(raw) : null;
    return { progress: normalizeProgress(value), recovered: false };
  } catch {
    return { progress: emptyProgress(), recovered: true };
  }
}
export function answerStep(run: Run, answer: string, expected: string): Run {
  const previous = run.answers[run.step];
  if (previous?.done) return run;
  const correct = answer.trim().toLowerCase() === expected.toLowerCase();
  const attempts = (previous?.attempts ?? 0) + 1;
  return {
    ...run,
    updated: new Date().toISOString(),
    answers: {
      ...run.answers,
      [run.step]: { attempts, correct, done: correct || attempts >= 2 },
    },
  };
}
export function advance(run: Run, count: number): Run {
  if (!run.answers[run.step]?.done) return run;
  return {
    ...run,
    step: Math.min(run.step + 1, count - 1),
    completed: run.step === count - 1,
    updated: new Date().toISOString(),
  };
}
export function stats(progress: Progress) {
  const ids = lessons.filter((l) => progress.awards[l.id]).map((l) => l.id);
  const badges = [
    {
      name: "First Lesson",
      detail: "Complete your first lesson",
      earned: ids.length >= 1,
    },
    {
      name: "Variables Started",
      detail: "Complete Variables",
      earned: ids.includes("variables"),
    },
    {
      name: "Control Flow",
      detail: "Complete If / else or Loops",
      earned: ids.includes("decisions") || ids.includes("loops"),
    },
    {
      name: "Method Explorer",
      detail: "Complete Methods",
      earned: ids.includes("methods"),
    },
    {
      name: "Consistent Learner",
      detail: "Complete three lessons",
      earned: ids.length >= 3,
    },
  ];
  return {
    completed: ids.length,
    percent: Math.round((ids.length / lessons.length) * 100),
    points: ids.reduce(
      (n, id) => n + lessons.find((l) => l.id === id)!.points,
      0,
    ),
    badges,
  };
}

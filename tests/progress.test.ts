import { test } from "node:test";
import assert from "node:assert/strict";
import { lessons, variables } from "../src/lib/lessons";
import {
  advance,
  answerStep,
  emptyProgress,
  newRun,
  stats,
  normalizeProgress,
  readDemoProgress,
} from "../src/lib/progress";

test("stored progress tolerates missing, malformed, and obsolete records", () => {
  for (const value of [null, false, [], "broken", 3])
    assert.deepEqual(normalizeProgress(value), emptyProgress());
  const clean = normalizeProgress({
    level: "Expert",
    runs: {
      variables: {
        step: 999,
        initial: 999,
        completed: true,
        answers: { 4: { attempts: 1, correct: true } },
      },
    },
    awards: { variables: "2026-12-09", removed: "2026-12-09" },
  });
  assert.equal(clean.level, null);
  assert.equal(clean.runs.variables.step, 0);
  assert.equal(clean.runs.variables.initial, 5);
  assert.equal(clean.runs.variables.completed, false);
  assert.equal(stats(clean).points, 100);
  assert.equal(clean.awards.removed, undefined);
});
test("storage recovery handles invalid JSON and denied access", () => {
  assert.equal(readDemoProgress({ getItem: () => "{broken" }).recovered, true);
  assert.equal(
    readDemoProgress({
      getItem: () => {
        throw new Error("denied");
      },
    }).recovered,
    true,
  );
});
test("normalization preserves valid attempts, completed traces and awards", () => {
  const p = emptyProgress();
  p.level = "Beginner";
  p.tour = true;
  let run = newRun(3);
  for (const step of variables(3).steps) {
    run = answerStep(run, step.question.answer, step.question.answer);
    run = advance(run, 5);
  }
  p.runs.variables = run;
  p.awards.variables = "2026-12-09";
  assert.deepEqual(normalizeProgress(JSON.parse(JSON.stringify(p))), p);
});
test("TC-10: an unanswered step cannot be skipped", () => {
  const run = newRun();
  assert.equal(advance(run, 5), run);
});
test("TC-07/08/09: correct answers resolve; first error hints; second error resolves", () => {
  let run = answerStep(newRun(), "6", "5");
  assert.deepEqual(run.answers[0], {
    attempts: 1,
    correct: false,
    done: false,
  });
  assert.equal(advance(run, 5), run);
  run = answerStep(run, "7", "5");
  assert.equal(run.answers[0].done, true);
  assert.equal(answerStep(run, "5", "5"), run);
  assert.equal(answerStep(newRun(), " 5 ", "5").answers[0].correct, true);
});
test("TC-05: all lessons can complete only after every event resolves", () => {
  for (const lesson of lessons) {
    let run = newRun();
    for (const step of lesson.steps) {
      run = answerStep(run, step.question.answer, step.question.answer);
      run = advance(run, lesson.steps.length);
    }
    assert.equal(run.completed, true);
    assert.equal(Object.keys(run.answers).length, lesson.steps.length);
  }
});
test("TC-11: restart resets answers without affecting permanent awards", () => {
  const p = emptyProgress();
  p.awards.variables = "2026-12-09";
  p.runs.variables = newRun(3);
  assert.equal(stats(p).points, 100);
  assert.deepEqual(p.runs.variables.answers, {});
});
test("TC-12/13: completion and rewards are unique per lesson", () => {
  const p = emptyProgress();
  p.awards.variables = "2026-12-09";
  assert.equal(stats(p).percent, 25);
  assert.equal(stats(p).points, 100);
  assert.equal(stats(p).badges.filter((b) => b.earned).length, 2);
  for (const l of lessons) p.awards[l.id] = "2026-12-09";
  assert.equal(stats(p).percent, 100);
  assert.equal(stats(p).points, 400);
  assert.equal(stats(p).badges.filter((b) => b.earned).length, 5);
});
test("TC-15: controlled values regenerate matching traces and reject unsupported values", () => {
  for (const n of [3, 5, 8]) {
    const l = variables(n);
    assert.equal(l.steps[0].question.answer, String(n));
    assert.equal(l.steps[4].output, String(n * 2 + 2));
    assert.equal(l.steps[2].state.saved, n);
  }
  assert.throws(() => variables(99));
});
test("lesson content has valid lines, four question types, and 4–8 events", () => {
  const types = new Set();
  for (const lesson of lessons) {
    assert.ok(lesson.steps.length >= 4 && lesson.steps.length <= 8);
    for (const s of lesson.steps) {
      assert.ok(s.line >= 1 && s.line <= lesson.code.length);
      assert.ok(s.question.hint && s.question.explanation);
      if (s.question.options)
        assert.ok(s.question.options.includes(s.question.answer));
      types.add(s.question.type);
    }
  }
  assert.equal(types.size, 4);
});

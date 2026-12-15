import { expect, test } from "@playwright/test";
import { lessons } from "../../src/lib/lessons";
const captureScreenshots =
  !process.env.CODESCOPE_TEST_BROWSER ||
  process.env.CODESCOPE_TEST_BROWSER === "edge";
test("complete learning flow, mistakes, persistence, edits, and rewards", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Make code/ })).toBeVisible();
  if (captureScreenshots)
    await page.screenshot({ path: "docs/screenshots/welcome.png", fullPage: true });
  await page
    .getByRole("button", { name: "Start your learning journey" })
    .click();
  await page.getByRole("button", { name: "Explore the demo" }).click();
  await page.getByRole("button", { name: /Beginner I’m/ }).click();
  await expect(page.getByRole("button", { name: /Beginner/ })).toBeVisible();
  if (captureScreenshots)
    await page.screenshot({ path: "docs/screenshots/dashboard.png", fullPage: true });
  await page.getByRole("button", { name: "Let’s start learning" }).click();
  await page.getByRole("button", { name: "Close tour" }).click();
  await expect(
    page.getByRole("button", { name: "Next step", exact: true }),
  ).toBeDisabled();
  await expect(page.locator('[aria-current="step"]')).toContainText(
    "int coins = 5;",
  );
  await page.getByLabel("Your prediction").fill("99");
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByText("Not quite. Try this hint.")).toBeVisible();
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(
    page.getByText("Let’s work through it. Answer: 5"),
  ).toBeVisible();
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  await page.reload();
  await page.getByRole("button", { name: "Continue learning" }).click();
  await expect(page.getByText("Step 2 of 5")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Review previous step" }),
  ).toBeDisabled();
  for (let i = 1; i < lessons[0].steps.length; i++) {
    const q = lessons[0].steps[i].question;
    if (q.options)
      await page.getByRole("radio", { name: q.answer, exact: false }).check();
    else await page.getByLabel("Your prediction").fill(q.answer);
    await page.getByRole("button", { name: "Check answer" }).click();
    await page
      .getByRole("button", {
        name: i === 4 ? "Finish lesson" : "Next step",
        exact: true,
      })
      .click();
  }
  await expect(page.getByText("25%", { exact: true })).toBeVisible();
  await expect(page.getByText("+100", { exact: true })).toBeVisible();
  await expect(page.getByText("Variables Started")).toBeVisible();
  if (captureScreenshots)
    await page.screenshot({ path: "docs/screenshots/completion.png", fullPage: true });
  await page.getByRole("button", { name: "Retry lesson", exact: true }).click();
  await page.getByLabel("Try a different starting value").selectOption("3");
  await page.getByRole("button", { name: "Restart trace" }).click();
  await expect(page.locator('[aria-current="step"]')).toContainText(
    "int coins = 3;",
  );
  await page.getByLabel("Your prediction").fill("3");
  await page.getByRole("button", { name: "Check answer" }).click();
  await expect(page.getByText("That’s it. Nicely done!")).toBeVisible();
  if (captureScreenshots)
    await page.screenshot({ path: "docs/screenshots/lesson.png", fullPage: true });
  await page.getByRole("button", { name: "Sign out" }).click();
  await page
    .getByRole("button", { name: "Start your learning journey" })
    .click();
  await page.getByRole("button", { name: "Explore the demo" }).click();
  await expect(page.getByText("1 of 4 lessons explored")).toBeVisible();
});
test("all topic lessons finish and mobile layout fits", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Start your learning journey" })
    .click();
  await page.getByRole("button", { name: "Explore the demo" }).click();
  await page.getByRole("button", { name: /Advanced I’m/ }).click();
  for (const lesson of lessons) {
    await page
      .getByRole("button", { name: "Explore lessons", exact: true })
      .click();
    await page
      .locator(".lesson-card")
      .filter({ has: page.getByRole("heading", { name: lesson.title }) })
      .getByRole("button")
      .click();
    if (await page.getByRole("button", { name: "Close tour" }).isVisible())
      await page.getByRole("button", { name: "Close tour" }).click();
    for (let i = 0; i < lesson.steps.length; i++) {
      const q = lesson.steps[i].question;
      if (q.options)
        await page.getByRole("radio", { name: q.answer, exact: false }).check();
      else await page.getByLabel("Your prediction").fill(q.answer);
      await page.getByRole("button", { name: "Check answer" }).click();
      await page
        .getByRole("button", {
          name: i === lesson.steps.length - 1 ? "Finish lesson" : "Next step",
          exact: true,
        })
        .click();
    }
    await expect(
      page.getByRole("heading", { name: "Look how far you’ve come." }),
    ).toBeVisible();
  }
  await expect(page.getByText("100%", { exact: true })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Return to overview" }).click();
  if (captureScreenshots)
    await page.screenshot({ path: "docs/screenshots/mobile.png", fullPage: true });
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('heading', { name: /Make code/ })).toBeVisible();
});

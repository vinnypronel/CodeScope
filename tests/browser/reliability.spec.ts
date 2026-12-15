import { test, expect } from "@playwright/test";

test("malformed persisted state recovers without crashing or skipping questions", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("codescope-demo-active", "true");
    localStorage.setItem(
      "codescope-demo-progress",
      JSON.stringify({
        level: "Beginner",
        tour: true,
        runs: {
          variables: { initial: 999, step: 300, answers: {}, completed: false },
        },
        awards: { variables: "2026-12-09" },
      }),
    );
  });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Continue learning", exact: true })
    .click();
  await expect(page.getByText("Step 1 of 5")).toBeVisible();
  await expect(page.locator('[aria-current="step"]')).toContainText(
    "int coins = 5;",
  );
  await expect(
    page.getByRole("button", { name: "Next step", exact: true }),
  ).toBeDisabled();
});

test("broken JSON offers a fresh journey", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("codescope-demo-active", "true");
    localStorage.setItem("codescope-demo-progress", "{broken");
  });
  await page.goto("/");
  await expect(
    page.getByText(
      "The saved demo could not be read. You can start a fresh learning journey.",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Where would you like to begin?" }),
  ).toBeVisible();
});

test("dashboard continues most recently updated lesson", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("codescope-demo-active", "true");
    localStorage.setItem(
      "codescope-demo-progress",
      JSON.stringify({
        level: "Beginner",
        tour: true,
        awards: {},
        runs: {
          variables: {
            step: 0,
            initial: 5,
            answers: {},
            completed: false,
            updated: "2026-12-08T12:00:00Z",
          },
          loops: {
            step: 0,
            initial: 5,
            answers: {},
            completed: false,
            updated: "2026-12-09T12:00:00Z",
          },
        },
      }),
    );
  });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Continue learning", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Small steps, on repeat" }),
  ).toBeVisible();
});

test("failed local saves are visible, retryable, and prevent accidental sign-out", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Start your learning journey" })
    .click();
  await page.getByRole("button", { name: "Explore the demo" }).click();
  await page.evaluate(() => {
    const original = Storage.prototype.setItem;
    (window as unknown as { restoreStorage: () => void }).restoreStorage =
      () => {
        Storage.prototype.setItem = original;
      };
    Storage.prototype.setItem = () => {
      throw new DOMException("Storage full", "QuotaExceededError");
    };
  });
  await page.getByRole("button", { name: /Beginner I’m/ }).click();
  await expect(
    page.getByText(
      "Storage unavailable. Keep this tab open to retain progress.",
    ),
  ).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(
    page.getByText(
      "Your latest progress has not been saved. Retry saving before signing out.",
    ),
  ).toBeVisible();
  await page.evaluate(() =>
    (window as unknown as { restoreStorage: () => void }).restoreStorage(),
  );
  await page.getByRole("button", { name: "Retry save" }).click();
  await expect(
    page.getByText("Saved on this browser", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { name: /Make code/ })).toBeVisible();
});

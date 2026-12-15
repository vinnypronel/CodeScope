import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { lessons } from "../../src/lib/lessons";

async function scan(page: Page, screen: string) {
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const violations = result.violations.map((violation) => ({
      screen,
      rule: violation.id,
      nodes: violation.nodes.map((node) => ({
        target: node.target,
        summary: node.failureSummary,
      })),
    }));
  if (violations.length) console.log(JSON.stringify(violations));
  return violations;
}

test("student screens and feedback have no detected WCAG A/AA violations", async ({
  page,
}) => {
  test.setTimeout(90000);
  const findings = [];
  await page.goto("/");
  findings.push(...(await scan(page, "welcome")));
  await page.getByRole("button", { name: "Start your learning journey" }).click();
  findings.push(...(await scan(page, "auth")));
  await page.getByRole("button", { name: "Explore the demo" }).click();
  findings.push(...(await scan(page, "level")));
  await page.getByRole("button", { name: /Beginner I’m/ }).click();
  findings.push(...(await scan(page, "dashboard")));
  await page.getByRole("button", { name: "View all lessons" }).click();
  findings.push(...(await scan(page, "catalog")));
  await page.getByRole("button", { name: "My achievements" }).click();
  findings.push(...(await scan(page, "rewards")));
  await page.getByRole("button", { name: "Overview" }).click();
  await page.getByRole("button", { name: "Let’s start learning" }).click();
  findings.push(...(await scan(page, "tour")));
  await page.getByRole("button", { name: "Close tour" }).click();
  findings.push(...(await scan(page, "lesson")));
  await page.getByLabel("Your prediction").fill("99");
  await page.getByRole("button", { name: "Check answer" }).click();
  findings.push(...(await scan(page, "hint")));
  await page.getByRole("button", { name: "Check answer" }).click();
  findings.push(...(await scan(page, "answer reveal")));
  await page.getByRole("button", { name: "Next step", exact: true }).click();
  for (let index = 1; index < lessons[0].steps.length; index++) {
    const question = lessons[0].steps[index].question;
    if (question.options)
      await page.getByRole("radio", { name: question.answer }).check();
    else await page.getByLabel("Your prediction").fill(question.answer);
    await page.getByRole("button", { name: "Check answer" }).click();
    await page
      .getByRole("button", {
        name: index === lessons[0].steps.length - 1 ? "Finish lesson" : "Next step",
        exact: true,
      })
      .click();
  }
  findings.push(...(await scan(page, "completion")));
  await page.getByRole("button", { name: "Retry lesson" }).click();
  await page.getByLabel("Try a different starting value").selectOption("3");
  findings.push(...(await scan(page, "restart confirmation")));
  expect(findings).toEqual([]);
});

test("keyboard skip link and tour dialog keep focus usable", async ({ page }) => {
  await page.goto("/");
  await page.locator(".brand").focus();
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("link", { name: "Skip to learning content" })).toBeFocused();
  await page.getByRole("button", { name: "Start your learning journey" }).click();
  await page.getByRole("button", { name: "Explore the demo" }).click();
  await page.getByRole("button", { name: /Beginner I’m/ }).click();
  await page.getByRole("button", { name: "Let’s start learning" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "Close tour" })).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("button", { name: "Next tip" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close tour" })).toBeFocused();
});

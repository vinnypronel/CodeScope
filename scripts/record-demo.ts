import { chromium } from "playwright";
import { copyFile, unlink } from "node:fs/promises";
import { join } from "node:path";
import { lessons } from "../src/lib/lessons";

const origin = "http://127.0.0.1:3127";
const output = join(process.cwd(), "docs", "demo-recording.webm");
async function main() {
  const browser = await chromium.launch({ channel: "msedge" });

  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: {
        dir: join(process.cwd(), "docs"),
        size: { width: 1280, height: 720 },
      },
    });
    const page = await context.newPage();
    const pause = (milliseconds = 700) => page.waitForTimeout(milliseconds);

    await page.goto(origin);
    await pause(1500);
    await page
      .getByRole("button", { name: "Start your learning journey" })
      .click();
    await pause();
    await page.getByRole("button", { name: "Explore the demo" }).click();
    await pause();
    await page.getByRole("button", { name: /Beginner I’m/ }).click();
    await pause(1300);
    await page.getByRole("button", { name: "Let’s start learning" }).click();
    await pause(900);
    await page.getByRole("button", { name: "Close tour" }).click();
    await pause(1300);

    await page.getByLabel("Your prediction").fill("99");
    await page.getByRole("button", { name: "Check answer" }).click();
    await pause(1400);
    await page.getByRole("button", { name: "Check answer" }).click();
    await pause(1500);
    await page.getByRole("button", { name: "Next step", exact: true }).click();

    for (let index = 1; index < lessons[0].steps.length; index++) {
      const question = lessons[0].steps[index].question;
      await pause(850);
      if (question.options)
        await page.getByRole("radio", { name: question.answer }).check();
      else await page.getByLabel("Your prediction").fill(question.answer);
      await page.getByRole("button", { name: "Check answer" }).click();
      await pause(850);
      await page
        .getByRole("button", {
          name:
            index === lessons[0].steps.length - 1
              ? "Finish lesson"
              : "Next step",
          exact: true,
        })
        .click();
    }
    await pause(2800);
    await page.getByRole("button", { name: "Return to overview" }).click();
    await pause(1300);
    await page.getByRole("button", { name: "View achievements" }).click();
    await pause(2300);

    const video = page.video();
    await context.close();
    if (!video) throw new Error("Browser video was not recorded.");
    const recorded = await video.path();
    await copyFile(recorded, output);
    await unlink(recorded);
    console.log(`Saved ${output}`);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

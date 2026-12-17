import { chromium } from "playwright";
import { copyFile, unlink } from "node:fs/promises";
import { join } from "node:path";

const origin = "http://127.0.0.1:3127";
const output = join(process.cwd(), "docs", "class-demo-15s.webm");

async function main() {
  const browser = await chromium.launch({ channel: "msedge" });
  try {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      recordVideo: { dir: join(process.cwd(), "docs"), size: { width: 1280, height: 720 } },
    });
    const page = await context.newPage();
    await page.goto(origin);
    await page.evaluate(() => {
      const dot = document.createElement("div");
      dot.id = "class-demo-pointer";
      Object.assign(dot.style, {
        position: "fixed", width: "18px", height: "18px", borderRadius: "50%",
        background: "rgba(27, 103, 80, .22)", border: "2px solid #1b6750",
        boxShadow: "0 0 0 4px rgba(255,255,255,.8)", pointerEvents: "none",
        zIndex: "2147483647", left: "0", top: "0", transform: "translate(620px, 380px)",
        transition: "transform 350ms ease-out",
      });
      document.body.append(dot);
    });
    const pause = (ms: number) => page.waitForTimeout(ms);
    const click = async (name: string | RegExp) => {
      const button = page.getByRole("button", { name });
      const box = await button.boundingBox();
      if (!box) throw new Error(`Missing button: ${name}`);
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      await page.evaluate(({ x, y }) => {
        const dot = document.getElementById("class-demo-pointer");
        if (dot) dot.style.transform = `translate(${x - 9}px, ${y - 9}px)`;
      }, { x, y });
      await pause(450);
      await button.click();
    };

    await pause(1200);
    await click("Start your learning journey");
    await pause(700);
    await click("Explore the demo");
    await pause(700);
    await click(/Beginner I’m/);
    await pause(1300);
    await click("Let’s start learning");
    await pause(800);
    await click("Close tour");
    await pause(2300);
    const video = page.video();
    await context.close();
    if (!video) throw new Error("Video was not recorded");
    const recorded = await video.path();
    await copyFile(recorded, output);
    await unlink(recorded);
    console.log(output);
  } finally {
    await browser.close();
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });

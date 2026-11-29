// Runs the Vite browser bundle in headless Chromium, so Node-only globals such as `process` or
// `Buffer` fail here as they would in a browser. Fails on a page error, or if the pass message
// never logs.
import { readFile } from "node:fs/promises";
import { chromium } from "playwright";

const PASS = "geo-resolve smoke test passed";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const passed = page.waitForEvent("console", { predicate: (m) => m.text() === PASS });
  const failed = page.waitForEvent("pageerror", { timeout: 0 }).then((error) => {
    throw error;
  });
  await page.addScriptTag({ type: "module", content: await readFile("dist/smoke.js", "utf8") });
  await Promise.race([passed, failed]);
  console.log(`Chromium ${browser.version()}: ${PASS}`);
} finally {
  await browser.close();
}

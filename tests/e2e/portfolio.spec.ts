import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const theme of ["light", "dark"]) {
  test(`${theme} public routes and accessible layout`, async ({
    page,
  }, info) => {
    await page.addInitScript(
      (value) => localStorage.setItem("portfolio-v2-theme", value),
      theme,
    );
    for (const path of [
      "/",
      "/resume",
      "/work/termrent",
      "/work/tripeta",
      "/work/apna-hostel",
      "/open-source",
      "/blog",
      "/writing",
    ]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
      if (path === "/")
        await info.attach(`home-${theme}`, {
          body: await page.screenshot(),
          contentType: "image/png",
        });
    }
  });
}
test("command palette, shortcuts, ledger and pipeline", async ({ page }, info) => {
  await page.goto("/");
  const launcher = info.project.name === "mobile" ? /^Menu$/ : /Open command palette/;
  await page.getByRole("button", { name: launcher }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const input = dialog.getByRole("combobox");
  await input.fill("TripETA");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/work\/tripeta/);
  await page.goto("/");
  await page.keyboard.press("g");
  await page.keyboard.press("s");
  await expect(page).toHaveURL(/#skills/);
  await page.keyboard.press("t");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".ledger details")).toHaveCount(8);
  await page.locator(".pipe").scrollIntoViewIfNeeded();
  const tab = page.getByRole("tab").first();
  await tab.focus();
  await tab.press("ArrowRight");
  await expect(page.getByRole("tab").nth(1)).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("V3 positioning, portfolio evidence and editorial pages", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "AI, full-stack & DevOps engineer",
  );
  await expect(
    page.locator(".hero").getByRole("link", { name: /^Resume/ }),
  ).toBeInViewport();
  await expect(
    page.getByRole("button", { name: /Copy email/ }).first(),
  ).toBeInViewport();
  await expect(
    page.getByRole("heading", { name: "Experience & Education" }),
  ).not.toBeInViewport();
  await info.attach("v3-first-viewport", {
    body: await page.screenshot(),
    contentType: "image/png",
  });
  await page.locator(".term").scrollIntoViewIfNeeded();
  for (const label of ["npx termrent", "--join", "--send ./archive.tar"]) {
    const chip = page.getByRole("button", { name: label, exact: true });
    await chip.press("Enter");
    await expect(chip).toHaveAttribute("aria-pressed", "true");
  }
  await expect(page.locator(".term pre")).toContainText("Send archive.tar");
  await page.locator(".pipe").scrollIntoViewIfNeeded();
  await expect(page.getByRole("tab")).toHaveCount(5);
  await expect(page.getByRole("tabpanel")).toContainText("Planned");
  await expect(
    page.locator(".ledger summary").filter({ hasText: "#1433" }),
  ).toContainText("add protocol.version span attribute to router and broker");
  await expect(page.locator(".foot .big")).toHaveText(
    /Say hello — it’s \d\d:\d\d IST\./,
  );
  await page.goto("/resume");
  await expect(page.locator(".resume-section")).toHaveCount(6);
  await page.goto("/writing");
  await expect(page.locator(".writing-row")).toHaveCount(1);
});

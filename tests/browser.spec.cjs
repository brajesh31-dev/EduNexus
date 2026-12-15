const { test, expect } = require("@playwright/test");
const AxeBuilder = require("@axe-core/playwright").default;

test("adds, searches, edits, persists and deletes a student", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#count")).toHaveText("4");
  await page.getByLabel("Age group").selectOption("minor");
  await expect(page.locator("#rows tr")).toHaveCount(1);
  await page.getByLabel("Age group").selectOption("all");

  await page.getByRole("button", { name: "Add student" }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel("Roll number").fill("101");
  await form.getByLabel("Full name").fill("Avery Fixture");
  await form.getByLabel("Age", { exact: true }).fill("23");
  await form.getByRole("button", { name: "Save student" }).click();
  await expect(form.getByRole("alert")).toHaveText("That roll number already exists.");
  await form.getByLabel("Roll number").fill("501");
  await form.getByRole("button", { name: "Save student" }).click();

  await page.getByRole("searchbox").fill("Avery");
  const row = page.getByRole("row").filter({ hasText: "Avery Fixture" });
  await row.getByRole("button", { name: /Edit/ }).click();
  await form.getByLabel("Age", { exact: true }).fill("24");
  await form.getByRole("button", { name: "Save student" }).click();
  await page.reload();
  await expect(row).toContainText("24");

  await row.getByRole("button", { name: /Delete/ }).click();
  await page.keyboard.press("Escape");
  await expect(row).toBeVisible();
  await row.getByRole("button", { name: /Delete/ }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Delete student" }).click();
  await expect(row).toHaveCount(0);

  await page.getByRole("button", { name: "Dark mode" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Dark mode" })).toHaveAttribute("aria-pressed", "true");
});

test("mobile layout and visible dialogs pass automated accessibility checks", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const audit = () => new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect((await audit()).violations).toEqual([]);
  await page.getByRole("button", { name: "Dark mode" }).click();
  await page.getByRole("button", { name: "Add student" }).click();
  await expect(page.getByRole("dialog").getByLabel("Roll number")).toBeFocused();
  expect((await audit()).violations).toEqual([]);
});

test("an unreadable cross-tab snapshot preserves the current form and never overwrites stored data", async ({ context, page }) => {
  await page.goto("/");
  const other = await context.newPage();
  await other.goto("/");
  const rosterKey = "edunexus.roster.v1";
  await page.getByRole("button", { name: "Add student" }).click();
  const editor = page.getByRole("dialog", { name: "Add student" });
  await editor.getByLabel("Roll number").fill("505");
  await editor.getByLabel("Full name").fill("Synthetic Student");
  await editor.getByLabel("Age", { exact: true }).fill("22");

  await other.evaluate(({ key }) => localStorage.setItem(key, "invalid fixture"), { key: rosterKey });
  await expect(page.locator("#notice")).toContainText("could not be read");
  await expect(editor).toBeVisible();
  await expect(editor.getByLabel("Full name")).toHaveValue("Synthetic Student");
  await editor.getByRole("button", { name: "Save student" }).click();
  await expect(page.getByRole("row").filter({ hasText: "Synthetic Student" })).toBeVisible();
  await expect(page.locator("#notice")).toContainText("stay in this tab");
  expect(await other.evaluate(key => localStorage.getItem(key), rosterKey)).toBe("invalid fixture");

  await other.evaluate(key => localStorage.removeItem(key), rosterKey);
  await expect(page.locator("#notice")).toHaveText("Roster refreshed from browser storage.");
  await expect(page.locator("#count")).toHaveText("4");
  await page.getByRole("button", { name: "Add student" }).click();
  await editor.getByLabel("Roll number").fill("506");
  await editor.getByLabel("Full name").fill("Recovery Fixture");
  await editor.getByLabel("Age", { exact: true }).fill("24");
  await editor.getByRole("button", { name: "Save student" }).click();
  await expect(other.getByRole("row").filter({ hasText: "Recovery Fixture" })).toBeVisible();
  await other.close();
});

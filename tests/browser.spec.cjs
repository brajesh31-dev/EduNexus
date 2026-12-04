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

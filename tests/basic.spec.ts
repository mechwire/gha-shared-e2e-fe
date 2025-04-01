import { test, expect } from "@playwright/test";

test("basic test", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByText("Hello my baby, hello my Honey, hello my ragtime gal!"),
  ).toBeVisible();

  if (process.env.NAME == "stubbed") {
    await expect(page.getByText("stubbed")).toBeVisible();
  } else {
    await expect(page.getByText("server")).toBeVisible();
  }
});

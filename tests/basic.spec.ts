import { test, expect } from "@playwright/test";

test(
  "basic test 1",
  {
    tag: ["@howard.joseph"],
  },
  async ({ page }) => {
    await page.goto("/");

    await expect(page.getByText("Hello my baby")).toBeVisible();

    if (process.env.NAME == "stubbed") {
      await expect(page.getByText("stubbed")).toBeVisible();
    } else {
      await expect(page.getByText("server")).toBeVisible();
    }
  },
);

test(
  "basic test 2",
  {
    tag: ["@howard.joseph", "@emerson.ida"],
  },
  async ({ page }) => {
    await page.goto("/");

    await expect(page.getByText("hello my Honey")).toBeVisible();

    if (process.env.NAME == "stubbed") {
      await expect(page.getByText("stubbed")).toBeVisible();
    } else {
      await expect(page.getByText("server")).toBeVisible();
    }
  },
);

test(
  "basic test 3",
  {
    tag: ["@emerson.ida"],
  },
  async ({ page }) => {
    await page.goto("/");

    await expect(page.getByText("hello my ragtime gal!")).toBeVisible();

    if (process.env.NAME == "stubbed") {
      await expect(page.getByText("stubbed")).toBeVisible();
    } else {
      await expect(page.getByText("server")).toBeVisible();
    }
  },
);

test(
  "test that would fail if we weren't filtering by tag",
  {
    tag: ["@coulton.jonathan"],
  },
  async ({ page }) => {
    await page.goto("/");

    await expect(page.getByText("long on bitcoin and regret")).toBeVisible();
  },
);

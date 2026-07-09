import { expect, test } from "@playwright/test";

test("player can complete the game and restart", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Source Sleuth" }),
  ).toBeVisible();

  for (let index = 0; index < 4; index += 1) {
    const sourceCards = page.getByRole("radio", { name: /trust/i });
    await page
      .getByRole("radio", { name: /unsupported|supported|uncertain/i })
      .first()
      .click();
    await sourceCards.first().click();
    await page.getByRole("button", { name: "Submit Case" }).click();
    await expect(page.getByText("Your judgment")).toBeVisible();
    await page
      .getByRole("button", { name: index === 3 ? "See Summary" : "Next Case" })
      .click();
  }

  await expect(page.getByText("Final score")).toBeVisible();
  await page.getByRole("button", { name: "Play Again" }).click();
  await expect(page.getByText("Case 1 of 4")).toBeVisible();
});

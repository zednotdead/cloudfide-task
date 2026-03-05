import { test, expect } from "./fixtures"

  test.beforeEach(async ({ uploadPage }) => {
    await uploadPage.goto()
    await uploadPage.upload()
    await uploadPage.submit()
  })

  test("can upload", async ({ page }) => {
    await expect(page).toHaveURL("/tree")
  })

  test("can clear", async ({ page }) => {
    await expect(page).toHaveURL("/tree")

    const clear = page.getByRole("button", { name: "Clear" })
    await clear.click()

    await expect(page).toHaveURL("/")
  })

  test("navigating to /tree after clearing redirects back to /", async ({
    page,
  }) => {
    await expect(page).toHaveURL("/tree")

    const clear = page.getByRole("button", { name: "Clear" })
    await clear.click()

    await expect(page).toHaveURL("/")
    await page.goto("/tree")
    await expect(page).toHaveURL("/")
  })

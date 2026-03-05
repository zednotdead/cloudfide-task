import { test, expect } from "./fixtures"

test.beforeEach(async ({ uploadPage }) => {
  await uploadPage.goto()
  await uploadPage.upload()
  await uploadPage.submit()
})

test("navigating to upload page redirects back to /tree", async ({
  uploadPage,
  page,
}) => {
  await expect(page).toHaveURL("/tree")
  await uploadPage.goto()
  await expect(page).toHaveURL("/tree")
})

test("can navigate", async ({ page }) => {
  await page.getByText("root").click()

  await expect(page).toHaveURL("/root")
  await expect(page.getByRole("heading", { name: "root" })).toBeVisible()

  await page.getByRole("link", { name: "src" }).click()

  await expect(page).toHaveURL("/root/src")
  await expect(page.getByRole("heading", { name: "src" })).toBeVisible()
})

test("can navigate back to tree", async ({ page }) => {
  await page.getByText("root").click()

  await expect(page).toHaveURL("/root")
  await expect(page.getByRole("heading", { name: "root" })).toBeVisible()

  await page.getByRole("link", { name: "src" }).click()

  await expect(page).toHaveURL("/root/src")
  await expect(page.getByRole("heading", { name: "src" })).toBeVisible()

  const back = page.getByRole("link", { name: "Tree" })
  await back.click()

  await expect(page).toHaveURL("/tree")
})

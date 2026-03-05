import { test, expect } from "./fixtures"

test("can view info on file", async ({ uploadPage, page }) => {
  await uploadPage.goto()
  await uploadPage.upload()
  await uploadPage.submit()

  await expect(page).toHaveURL("/tree")

  await page.goto("/root/package.json")
  await expect(
    page.getByRole("heading", { name: "package.json" })
  ).toBeVisible()
  await expect(page.getByText("Full path: /root/package.json")).toBeVisible()
  await expect(page.getByText("Size: 300 B")).toBeVisible()
})

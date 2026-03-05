import { test, expect } from "./fixtures"

test("can view info on directory", async ({ uploadPage, page }) => {
  await uploadPage.goto()
  await uploadPage.upload()
  await uploadPage.submit()

  await expect(page).toHaveURL("/tree")

  await page.goto("/root")
  await expect(page.getByRole("heading", { name: "root" })).toBeVisible()
  await expect(page.getByText("Size: 1.8 KB")).toBeVisible()

  const children = page.getByTestId("node-details-children")
  const childnodes = await children.getByRole("listitem").all()

  await expect(page.getByText("Children (2):")).toBeVisible()
  expect(childnodes).toHaveLength(2)
})

test("can navigate to children", async ({ uploadPage, page }) => {
  await uploadPage.goto()
  await uploadPage.upload()
  await uploadPage.submit()

  await expect(page).toHaveURL("/tree")

  await page.goto("/root")

  const children = page.getByTestId("node-details-children")
  const link = children.getByRole("listitem", { name: "src" }).getByRole("link")

  await link.click()

  await expect(page).toHaveURL("/root/src")
})

test("can navigate to parent", async ({ uploadPage, page }) => {
  await uploadPage.goto()
  await uploadPage.upload()
  await uploadPage.submit()

  await expect(page).toHaveURL("/tree")

  await page.goto("/root/src/components")

  await page.getByLabel("Navigate to parent").click()
  await page.goto("/root/src")

  await page.getByLabel("Navigate to parent").click()
  await page.goto("/root")

  await page.getByLabel("Navigate to parent").click()
  await page.goto("/tree")
})

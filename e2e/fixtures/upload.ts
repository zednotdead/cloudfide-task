import { expect } from "@playwright/test"

import type { Page } from "@playwright/test"
import path from "path"

export class UploadPageFixture {
  constructor(public readonly page: Page) {}

  async goto() {
    await this.page.goto("/")
  }

  async upload() {
    const upload = this.page.getByLabel(/Click to upload/)
    await upload.setInputFiles(
      path.resolve("./src/__test__/stubs/payload.json")
    )

    expect(this.page.getByText("payload.json")).toBeVisible()
  }

  async submit() {
    const submit = this.page.getByText("Submit")
    expect(submit).not.toBeDisabled()

    await submit.click()
  }
}

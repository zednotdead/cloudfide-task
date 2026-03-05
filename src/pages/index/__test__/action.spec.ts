import { expect } from "vitest"
import { action as actionFactory } from "../action"
import type { Store } from "jotai/vanilla/store"
import type { ActionFunction } from "react-router-dom"
import { createStore } from "jotai"
import stub from "@/__test__/stubs/payload.json"
import { $filetree } from "@/stores"

describe("Upload file action", () => {
  let store: Store
  let action: ActionFunction

  beforeEach(() => {
    store = createStore()
    action = actionFactory(store)
  })

  const makeRequest = (file?: File): Request => {
    const fd = new FormData()
    if (file) fd.set("json", file)
    const request = new Request("", { body: fd, method: "POST" })

    return request
  }

  it("sends error if no file was found", async () => {
    const request = makeRequest()
    const result = await action({ params: {}, request })
    expect(result).toHaveProperty(
      "error",
      "The JSON file was not found or was empty!"
    )
  })

  it("sends error if file is empty", async () => {
    const file = new File([""], "payload.json", { type: "application/json" })
    const request = makeRequest(file)

    const result = await action({ params: {}, request })
    expect(result).toHaveProperty(
      "error",
      "The JSON file was not found or was empty!"
    )
  })

  it("sends error if file is not JSON", async () => {
    const file = new File(["Hello, world!"], "payload.md", {
      type: "text/markdown",
    })
    const request = makeRequest(file)

    const result = await action({ params: {}, request })
    expect(result).toHaveProperty(
      "error",
      "The file you uploaded was not JSON!"
    )
  })

  it("sends error if file is improperly formatted", async () => {
    const payload = {}

    const file = new File([JSON.stringify(payload)], "payload.json", {
      type: "application/json",
    })
    const request = makeRequest(file)

    const result = await action({ params: {}, request })
    expect(result).toHaveProperty(
      "error",
      "Your file was not formatted correctly."
    )
  })

  it("parses file properly and sets it in the atom", async () => {
    const file = new File([JSON.stringify(stub)], "payload.json", {
      type: "application/json",
    })
    const request = makeRequest(file)

    const result = await action({ params: {}, request })
    expect(result).toBeInstanceOf(Response)

    const dataInStore = store.get($filetree)
    expect(dataInStore).toEqual(stub)
  })
})

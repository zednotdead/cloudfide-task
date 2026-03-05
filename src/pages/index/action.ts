import { redirect, type ActionFunction } from "react-router-dom"
import z from "zod"
import { $filetree } from "@/stores"
import { NodeSchema } from "@/domain/schema"
import type { Store } from "jotai/vanilla/store"

export const action: (store: Store) => ActionFunction =
  (store) =>
  async ({ request }) => {
    const fd = await request.formData()
    const uploadedJson = fd.get("json")

    if (!uploadedJson) {
      return { error: "The JSON file was not found or was empty!" }
    }

    const file = uploadedJson as File
    if (file.type !== "application/json") {
      return { error: "The file you uploaded was not JSON!" }
    }

    const fileContent = await file.text()
    const parsedFile = z.safeParse(NodeSchema, JSON.parse(fileContent))

    if (!parsedFile.success) {
      return { error: "Your file was not formatted correctly." }
    }

    const data = parsedFile.data

    store.set($filetree, data)

    return redirect("/tree")
  }

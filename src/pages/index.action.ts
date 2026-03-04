import { redirect, type ActionFunction } from "react-router-dom"
import z from "zod"
import { $filetree } from "../stores/filetree"
import { store } from "../stores"
import { NodeSchema } from "../domain/schema"

export const action: ActionFunction = async ({ request }) => {
  const fd = await request.formData()
  const uploadedJson = fd.get("json")

  if (!uploadedJson) {
    return { error: "No json was found!" }
  }

  const file = uploadedJson as File
  if (file.type != "application/json") {
    return { error: "The file you uploaded was not JSON!" }
  }

  const fileContent = await file.text()
  const parsedFile = z.safeParse(NodeSchema, JSON.parse(fileContent))

  if (!parsedFile.success) {
    return { error: z.treeifyError(parsedFile.error) }
  }

  const data = parsedFile.data

  store.set($filetree, data)

  return redirect("/tree")
}

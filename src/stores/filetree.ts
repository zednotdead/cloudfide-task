import { atomWithStorage } from "jotai/utils"
import type { NodeSchemaType } from "../domain/schema"

export const $filetree = atomWithStorage<NodeSchemaType | null>(
  "filetree",
  null,
  undefined,
  { getOnInit: true }
)

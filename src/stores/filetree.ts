import { atomWithStorage } from "jotai/utils"
import type { NodeSchemaType } from "../domain/schema"
import { convertToInode } from "../domain/model"
import { atom } from "jotai"

export const $filetree = atomWithStorage<NodeSchemaType | null>(
  "filetree",
  null,
  undefined,
  { getOnInit: true }
)

export const $inodetree = atom((get) => {
  const tree = get($filetree)

  const map = tree ? convertToInode(tree) : null
  return map
})

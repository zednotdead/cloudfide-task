import { atomWithStorage } from "jotai/utils"
import { atom } from "jotai"
import { $inodetree } from "./filetree"

export const $query = atomWithStorage<string>("query", "", undefined, {
  getOnInit: true,
})

const LIMIT_SEARCH_RESULT = 10

export const $searchResult = atom((get) => {
  const ft = get($inodetree)
  const query = get($query)

  if (!ft?.inodes || query === "") {
    return []
  }

  const keys = Array.from(ft.inodes.keys())
  const results = []

  for (const key of keys) {
    if (key.includes(query)) {
      const searchResult = ft.inodes.get(key)
      if (searchResult) {
        results.push(searchResult)
      }

      if (results.length === LIMIT_SEARCH_RESULT) {
        break
      }
    }
  }

  return results
})

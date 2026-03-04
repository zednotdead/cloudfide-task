import { atomWithStorage } from "jotai/utils"
import { atom } from "jotai"
import { $inodetree } from "./filetree"

export const $query = atomWithStorage<string>(
  "query",
  "",
  {
    getItem(key, initialValue) {
      const url = new URL(window.location.href)

      return url.searchParams.get(key) || initialValue
    },
    setItem(key, newValue) {
      const url = new URL(window.location.href)

      if (newValue) url.searchParams.set(key, newValue)
      else url.searchParams.delete(key)

      window.history.pushState(null, "", url.toString())
    },
    removeItem(key) {
      const url = new URL(window.location.href)

      url.searchParams.delete(key)

      window.history.pushState(null, "", url.toString())
    },
  },
  { getOnInit: true }
)

const LIMIT_SEARCH_RESULT = 3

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

import type { Store } from "jotai/vanilla/store"
import { redirect } from "react-router-dom"
import { $filetree } from "../stores"

export function redirectIfFiletreeEmpty(store: Store) {
  const ft = store.get($filetree)
  if (!ft) {
    return redirect("/")
  }

  return true
}

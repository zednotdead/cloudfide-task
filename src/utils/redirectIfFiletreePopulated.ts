import type { Store } from "jotai/vanilla/store"
import { redirect } from "react-router-dom"
import { $filetree } from "../stores"

export function redirectIfFiletreePopulated(store: Store) {
  const ft = store.get($filetree)
  if (ft) {
    return redirect("/tree")
  }

  return true
}

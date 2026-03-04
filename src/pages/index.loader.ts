import { redirect, type LoaderFunction } from "react-router-dom"
import { $filetree } from "../stores/filetree"
import { store } from "../stores"

export const loader: LoaderFunction = () => {
  const ft = store.get($filetree)
  if (ft) {
    return redirect("/tree")
  }

  return true
}

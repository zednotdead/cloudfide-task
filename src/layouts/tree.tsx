import { type FC } from "react"
import { Outlet, useRevalidator } from "react-router-dom"
import { useSetAtom } from "jotai"
import { $filetree, $query } from "../stores"
import { SearchInput } from "../components/search/input"
import { SearchResults } from "../components/search/results"

const FileTreeLayout: FC = () => {
  const setQuery = useSetAtom($query)
  const setFiletree = useSetAtom($filetree)
  const revalidator = useRevalidator()

  const clear = () => {
    setQuery("")
    setFiletree(null)
    revalidator.revalidate()
  }

  return (
    <>
      <div className="w-full mx-auto max-w-xl p-4 flex flex-col">
        <div className="flex flex-row gap-2">
          <SearchInput />
          <button type="button" onClick={clear} tabIndex={1}>
            Clear
          </button>
        </div>
        <div className="mt-4">
          <SearchResults />
        </div>
      </div>

      <div className="mx-4 md:mx-auto max-w-3xl border-2 border-black p-4">
        <Outlet />
      </div>
    </>
  )
}

export default FileTreeLayout

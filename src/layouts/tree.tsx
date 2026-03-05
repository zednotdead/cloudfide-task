import { type FC } from "react"
import { Link, Outlet, useRevalidator } from "react-router-dom"
import { useSetAtom } from "jotai"
import { $filetree, $query } from "@/stores"
import { SearchInput } from "@/components/search/input"
import { SearchResults } from "@/components/search/results"
import { FolderTree, CircleX } from "lucide-react"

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
        <div className="grid grid-cols-[auto_3fr_auto] gap-4">
          <Link
            className="grid size-full place-items-center"
            to="/tree"
            aria-label="Tree"
	    title="Tree"
          >
            <FolderTree />
          </Link>
          <SearchInput />
          <button
            className="grid size-full place-items-center cursor-pointer"
            type="button"
            onClick={clear}
            tabIndex={1}
            aria-label="Clear"
	    title="Clear"
          >
	    <CircleX />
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

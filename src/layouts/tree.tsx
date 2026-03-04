import { type FC } from "react"
import { Outlet } from "react-router-dom"
import { Search } from "../components/search"

const FileTreeLayout: FC = () => {
  return (
    <>
      <Search />
      <div className="mx-auto max-w-3xl border-2 border-black p-4">
        <Outlet />
      </div>
    </>
  )
}

export default FileTreeLayout

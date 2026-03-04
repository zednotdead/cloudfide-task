import { useContext, type FC } from "react"
import { Outlet } from "react-router-dom"
import { FileTreeContext } from "../context/FileTreeContext"

const TreeLayout: FC = () => {
  const { query, updateQuery, searchResult } = useContext(FileTreeContext)

  return (
    <>
      <div>
        <input
          value={query}
          onChange={(v) => updateQuery(v.currentTarget.value)}
        />

        <pre>{JSON.stringify(searchResult, null, 2)}</pre>
      </div>
      <Outlet />
    </>
  )
}

export default TreeLayout

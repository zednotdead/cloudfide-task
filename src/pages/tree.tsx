import { useContext, type FC } from "react"
import { FileTreeLeaf } from "../components/tree/leaf"
import { FileTreeContext } from "../context/FileTreeContext"

const FileTreeJsonPage: FC = () => {
  const { root, search } = useContext(FileTreeContext)

  return (
    root && (
      <>
	<pre>{JSON.stringify(search("src"), null, 2)}</pre>
	<FileTreeLeaf node={root} />
      </>
    )
  )
}

export default FileTreeJsonPage

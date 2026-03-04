import { useContext, type FC } from "react"
import { FileTreeLeaf } from "../components/tree/leaf"
import { FileTreeContext } from "../context/FileTreeContext"

const FileTreeJsonPage: FC = () => {
  const { root } = useContext(FileTreeContext)

  return root && <FileTreeLeaf node={root} />
}

export default FileTreeJsonPage

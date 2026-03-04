import { type FC } from "react"
import { FileTreeLeaf } from "../components/tree/leaf"
import { useAtomValue } from "jotai"
import { $inodetree } from "../stores"

const FileTreeJsonPage: FC = () => {
  const ft = useAtomValue($inodetree)

  return ft?.root && <FileTreeLeaf node={ft.root} />
}

export default FileTreeJsonPage

import { type FC } from "react"
import type { FileNode } from "../../domain/model"
import { Link } from "react-router-dom"
import { formatBytes } from "../../utils/formatBytes"

export const FileTreeFileLeaf: FC<{ node: FileNode }> = ({ node }) => {

  return (
    <p>
      [FIL] <Link to={node.path}>{node.name}</Link> {formatBytes(node.size)}
    </p>
  )
}

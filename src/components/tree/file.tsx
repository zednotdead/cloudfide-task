import { type FC } from "react"
import type { FileNode } from "../../domain/model"
import { Link } from "react-router-dom"

export const FileTreeFileLeaf: FC<{ node: FileNode }> = ({ node }) => {

  return (
    <p>
      [FIL] <Link to={node.path}>{node.name}</Link> {node.size}
    </p>
  )
}

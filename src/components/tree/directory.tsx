import type { FC } from "react"
import { FileTreeLeaf } from "./leaf"
import type { DirectoryNode } from "../../domain/model"
import { Link } from "react-router-dom"
import { formatBytes } from "../../utils/formatBytes"

export const FileTreeDirectoryLeaf: FC<{ node: DirectoryNode }> = ({
  node,
}) => {
  return (
    <>
      <p>[DIR] <Link to={node.path}>{node.name}</Link> {formatBytes(node.size)}</p>
      <ul className="pl-2">
        {node.children.map((child) => (
          <li key={node.name + child.name}>
            <FileTreeLeaf node={child} />
          </li>
        ))}
      </ul>
    </>
  )
}

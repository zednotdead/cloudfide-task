import type { FC } from "react"
import { FileTreeDirectoryLeaf } from "./directory"
import { FileTreeFileLeaf } from "./file"
import type { DirectoryNode, Inode } from "../../domain/model"

export const FileTreeLeaf: FC<{ node: Inode; parent?: DirectoryNode }> = ({
  node,
}) => {
  return (
    <div className="my-2">
      {node.type === "file" ? (
        <FileTreeFileLeaf node={node} />
      ) : (
        <FileTreeDirectoryLeaf node={node} />
      )}
    </div>
  )
}

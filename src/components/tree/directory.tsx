import type { FC } from "react"
import { FileTreeLeaf } from "./leaf"
import type { Inode } from "@/domain/model"
import { FileTreeLeafTitle } from "./title"

export const FileTreeDirectoryLeaf: FC<{ node: Inode }> = ({ node }) => {
  if (node.type === "file") return null

  return (
    <>
      <FileTreeLeafTitle node={{ ...node, type: "folder" }}>
        {node.name}
      </FileTreeLeafTitle>
      <ul className="ml-2 pl-2 border-l-2 border-black">
        {node.children.map((child) => (
          <li key={node.name + child.name}>
            <FileTreeLeaf node={child} />
          </li>
        ))}
      </ul>
    </>
  )
}

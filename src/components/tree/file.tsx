import { type FC } from "react"
import type { FileNode } from "@/domain/model"
import { FileTreeLeafTitle } from "./title"

export const FileTreeFileLeaf: FC<{ node: FileNode }> = ({ node }) => (
  <FileTreeLeafTitle node={{ type: "file", ...node }}>
    {node.name}
  </FileTreeLeafTitle>
)

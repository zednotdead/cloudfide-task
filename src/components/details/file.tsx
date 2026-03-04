/*
Widok szczegółów pliku

- Nazwa
- Rozmiar (formatowany jako B / KB / MB)
- Pełna ścieżka od roota
*/

import type { FC } from "react"
import type { FileNode } from "@/domain/model"
import { File } from "lucide-react"
import { NodeDetailsTitle } from "./blocks/title"
import { NodeDetailsPath } from "./blocks/path"
import { NodeDetailsSize } from "./blocks/size"
import { NodeDetailsContainer } from "./blocks/wrapper"

export const FileDetails: FC<{ node: FileNode }> = ({ node }) => {
  return (
    <NodeDetailsContainer>
      <NodeDetailsTitle icon={<File />}>{node.name}</NodeDetailsTitle>
      <NodeDetailsPath>{node.path}</NodeDetailsPath>
      <NodeDetailsSize bytes={node.size} />
    </NodeDetailsContainer>
  )
}

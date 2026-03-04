/*
Widok szczegółów folderu

- Nazwa
- Liczba bezpośrednich dzieci
- Całkowity rozmiar wszystkich plików w podrzewie
- Lista dzieci z linkami
*/

import type { FC } from "react"
import type { DirectoryNode } from "../../domain/model"
import { Folder } from "lucide-react"
import { NodeDetailsChildren } from "./blocks/children"
import { NodeDetailsTitle } from "./blocks/title"
import { NodeDetailsPath } from "./blocks/path"
import { NodeDetailsSize } from "./blocks/size"
import { NodeDetailsContainer } from "./blocks/wrapper"

export const DirectoryDetails: FC<{ node: DirectoryNode }> = ({ node }) => {
  return (
    <NodeDetailsContainer>
      <NodeDetailsTitle icon={<Folder />}>{node.name}</NodeDetailsTitle>
      <NodeDetailsPath>{node.path}</NodeDetailsPath>
      <NodeDetailsSize bytes={node.size} />

      <NodeDetailsChildren childNodes={node.children} />
    </NodeDetailsContainer>
  )
}

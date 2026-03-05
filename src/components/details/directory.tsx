/*
Widok szczegółów folderu

- Nazwa
- Liczba bezpośrednich dzieci
- Całkowity rozmiar wszystkich plików w podrzewie
- Lista dzieci z linkami
*/

import type { FC } from "react"
import type { DirectoryNode } from "@/domain/model"
import { Folder } from "lucide-react"
import { NodeDetailsChildren } from "./blocks/children"
import { NodeDetailsName } from "./blocks/title"
import { NodeDetailsSize } from "./blocks/size"
import { NodeDetailsContainer } from "./blocks/wrapper"

export const DirectoryDetails: FC<{ node: DirectoryNode }> = ({ node }) => (
  <NodeDetailsContainer
    title={<NodeDetailsName icon={<Folder />}>{node.path}</NodeDetailsName>}
    node={node}
  >
    <NodeDetailsSize bytes={node.size} />

    <NodeDetailsChildren childNodes={node.children} />
  </NodeDetailsContainer>
)

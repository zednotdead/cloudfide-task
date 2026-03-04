/*
Widok szczegółów folderu

- Nazwa
- Liczba bezpośrednich dzieci
- Całkowity rozmiar wszystkich plików w podrzewie
- Lista dzieci z linkami
*/

import type { FC } from "react"
import type { DirectoryNode } from "../../domain/model"
import { formatBytes } from "../../utils/formatBytes"
import { FileTreeLeafTitle } from "../tree/title"

export const DirectoryDetails: FC<{ node: DirectoryNode }> = ({ node }) => {
  return (
    <div className="">
      <h1>File: {node.name}</h1>
      <p>Size: {formatBytes(node.size)}</p>
      <p>Children: {node.children.length}</p>
      <p>Full path: {node.path}</p>

      <ul>
        {node.children.map((child) => (
          <li key={child.path}>
            <FileTreeLeafTitle node={child} />
          </li>
        ))}
      </ul>
    </div>
  )
}

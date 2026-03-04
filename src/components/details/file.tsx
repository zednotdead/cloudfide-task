/*
Widok szczegółów pliku

- Nazwa
- Rozmiar (formatowany jako B / KB / MB)
- Pełna ścieżka od roota
*/

import type { FC } from "react"
import type { FileNode } from "../../domain/model"
import { formatBytes } from "../../utils/formatBytes"

export const FileDetails: FC<{ node: FileNode }> = ({ node }) => {
  return (
    <div className="">
      <h1>File: {node.name}</h1>
      <p>Size: {formatBytes(node.size)}</p>
      <p>Full path: {node.path}</p>
    </div>
  )
}

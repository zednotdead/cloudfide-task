import { createContext } from "react"
import { type Inode } from "../../domain/model"

interface FileTreeContextData {
  files?: Map<string, Inode>
  root?: Inode
  search: (query: string) => Inode[]
}

export const FileTreeContext = createContext<FileTreeContextData>({
  files: new Map(),
  search(_query) {
    return []
  },
})

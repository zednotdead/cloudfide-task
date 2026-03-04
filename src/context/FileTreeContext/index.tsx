import { createContext } from "react"
import { type Inode } from "../../domain/model"

interface FileTreeContextData {
  files?: Map<string, Inode>
  root?: Inode
  query: string
  updateQuery: (query: string) => void
  searchResult: Inode[]
}

export const FileTreeContext = createContext<FileTreeContextData>({
  query: "",
  files: new Map(),
  updateQuery(_query) {
    return;
  },
  searchResult: []
})

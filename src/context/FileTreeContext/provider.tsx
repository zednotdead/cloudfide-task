
import {
  useCallback,
  useMemo,
  type FC,
  type PropsWithChildren,
} from "react"
import { convertToInode } from "../../domain/model"
import { useAtomValue } from "jotai"
import { $filetree } from "../../stores/filetree"
import { FileTreeContext } from "."

const LIMIT_SEARCH_RESULT = 2

export const FileTreeContextProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const data = useAtomValue($filetree)
  const ft = useMemo(() => {
    const map = data ? convertToInode(data) : null
    return map
  }, [data])

  const search = useCallback(
    (query: string) => {
      if (!ft?.inodes) {
        return []
      }
      const keys = Array.from(ft.inodes.keys())
      const results = []

      for (const key of keys) {
        if (key.includes(query)) {
          const searchResult = ft.inodes.get(key)
          if (searchResult) {
            results.push(searchResult)
          }

          if (results.length === LIMIT_SEARCH_RESULT) {
            break
          }
        }
      }

      return results
    },
    [ft]
  )

  return (
    <FileTreeContext.Provider
      value={{
        files: ft?.inodes,
        root: ft?.root,
        search,
      }}
    >
      {children}
    </FileTreeContext.Provider>
  )
}

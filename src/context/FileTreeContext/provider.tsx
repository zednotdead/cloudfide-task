
import {
  type FC,
  type PropsWithChildren,
} from "react"
import { $inodetree, $query, $searchResult } from "../../stores"
import { FileTreeContext } from "."
import { useAtom, useAtomValue } from "jotai"

export const FileTreeContextProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const ft = useAtomValue($inodetree)

  const [query, updateQuery] = useAtom($query)
  const searchResult = useAtomValue($searchResult)

  return (
    <FileTreeContext.Provider
      value={{
        files: ft?.inodes,
        root: ft?.root,
	query,
	updateQuery,
	searchResult
      }}
    >
      {children}
    </FileTreeContext.Provider>
  )
}

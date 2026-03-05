import type { FC } from "react"
import { $searchResult } from "@/stores"
import { useAtomValue } from "jotai"
import { FileTreeLeafTitle } from "../tree/title"

export const SearchResults: FC = () => {
  const searchResult = useAtomValue($searchResult)

  return (
    searchResult.length > 0 && (
      <ul>
        {searchResult.map((result) => (
          <li key={result.path}>
            <FileTreeLeafTitle node={result}>{result.path}</FileTreeLeafTitle>
          </li>
        ))}
      </ul>
    )
  )
}

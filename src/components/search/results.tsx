import type { FC } from "react"
import { $searchResult } from "../../stores"
import { useAtomValue } from "jotai"
import { Link } from "react-router-dom"

export const SearchResults: FC = () => {
  const searchResult = useAtomValue($searchResult)

  return searchResult.length > 0 && (
    <ul>
      {searchResult.map((result) => (
        <li key={result.path}>
          <Link to={result.path}>{result.path}</Link>
        </li>
      ))}
    </ul>
  )
}

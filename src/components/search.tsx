import { useAtom } from "jotai"
import type { FC } from "react"
import { $query, $searchResult } from "../stores"
import { useAtomValue } from "jotai"
import { Link } from "react-router-dom"

export const Search: FC = () => {
  const [query, updateQuery] = useAtom($query)
  const searchResult = useAtomValue($searchResult)

  return (
    <div>
      <input value={query} onChange={(v) => updateQuery(v.target.value)} />

      <ul>
        {searchResult.map((result) => (
          <li key={result.path}>
            <Link to={result.path}>{result.path}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

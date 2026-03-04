import { useAtom } from "jotai"
import type { FC } from "react"
import { $query } from "../../stores"

export const SearchInput: FC = () => {
  const [query, updateQuery] = useAtom($query)

  return (
    <input
      placeholder="/root/..."
      tabIndex={0}
      className="border-black border-2 p-2 w-full"
      value={query}
      onChange={(v) => updateQuery(v.target.value)}
      role="search"
    />
  )
}

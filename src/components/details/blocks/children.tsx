import type { FC } from "react"
import type { Inode } from "../../../domain/model"
import { FileTreeLeafTitle } from "../../tree/title"

export const NodeDetailsChildren: FC<{ childNodes: Inode[] }> = ({
  childNodes,
}) => (
  <>
    <h2 className="font-bold text-lg">Children ({childNodes.length}):</h2>
    <ul className="flex flex-col gap-2 mt-2">
      {childNodes.map((child) => (
        <li key={child.path}>
          <FileTreeLeafTitle node={child} />
        </li>
      ))}
    </ul>
  </>
)

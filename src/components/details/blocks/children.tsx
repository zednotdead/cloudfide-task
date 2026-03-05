import type { FC } from "react"
import type { Inode } from "@/domain/model"
import { FileTreeLeafTitle } from "@/components/tree/title"

export const NodeDetailsChildren: FC<{ childNodes: Inode[] }> = ({
  childNodes,
}) => (
  <div data-testid="node-details-children">
    <h2 id="node-details-children-title" className="font-bold text-lg">Children ({childNodes.length}):</h2>
    <ul className="flex flex-col gap-2 mt-2">
      {childNodes.map((child) => (
        <li aria-label={child.name} key={child.path}>
          <FileTreeLeafTitle node={child}>{child.name}</FileTreeLeafTitle>
        </li>
      ))}
    </ul>
  </div>
)

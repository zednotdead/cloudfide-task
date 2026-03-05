import type { FC, PropsWithChildren } from "react"
import type { Inode } from "@/domain/model"
import { File, Folder } from "lucide-react"
import { Link } from "react-router-dom"
import { formatBytes } from "@/utils/formatBytes"

export const FileTreeLeafTitle: FC<PropsWithChildren<{ node: Inode }>> = ({ node, children }) => {
  return (
    <Link
      aria-label={node.name}
      to={node.path}
      className="grid grid-cols-[auto_1fr_auto] w-full gap-2 px-2 hover:bg-amber-500/20"
    >
      {node.type === "folder" ? <Folder /> : <File />}
      <span className="font-bold">{children}</span>{" "}
      <span className="text-right">{formatBytes(node.size)}</span>
    </Link>
  )
}

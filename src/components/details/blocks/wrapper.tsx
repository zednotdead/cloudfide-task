import type { DirectoryNode, FileNode } from "@/domain/model"
import { getParentOfPath } from "@/utils/getParent"
import { CornerRightUp } from "lucide-react"
import type { FC, PropsWithChildren, ReactNode } from "react"
import { Link } from "react-router-dom"

export const NodeDetailsContainer: FC<
  PropsWithChildren<{ title: ReactNode; node: FileNode | DirectoryNode }>
> = ({ node, title, children }) => {
  const parentPath = getParentOfPath(node.path) ?? "/tree"

  return (
    <div className="flex flex-col">
      <div className="flex flex-row justify-between">
        {title}

        {parentPath && (
          <Link
            title="Navigate to parent"
            aria-label="Navigate to parent"
            className="size-8 grid place-items-center"
            to={parentPath}
          >
            <CornerRightUp />
          </Link>
        )}
      </div>

      {children}
    </div>
  )
}

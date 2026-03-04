import type { FC, PropsWithChildren } from "react"

export const NodeDetailsContainer: FC<PropsWithChildren> = ({ children }) => {
  return <div className="text-lg">{children}</div>
}

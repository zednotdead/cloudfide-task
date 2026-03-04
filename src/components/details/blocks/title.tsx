import type { FC, PropsWithChildren, ReactNode } from "react"

export const NodeDetailsTitle: FC<PropsWithChildren<{ icon: ReactNode }>> = ({ icon, children }) => (
  <h1 className="font-bold text-xl flex items-center gap-2 my-1">
    {icon} {children}
  </h1>
)

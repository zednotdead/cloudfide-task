import type { FC, PropsWithChildren } from "react";

export const NodeDetailsPath: FC<PropsWithChildren> = ({ children }) => (
  <p data-testid="node-details-path" className="my-1">
    <b>Full path:</b> {children}
  </p>
)

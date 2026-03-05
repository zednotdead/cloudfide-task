import type { FC } from "react"
import { formatBytes } from "@/utils/formatBytes"

export const NodeDetailsSize: FC<{ bytes: number }> = ({ bytes }) => (
  <p data-testid="node-details-size" className="my-1">
    <b>Size:</b> {formatBytes(bytes)}
  </p>
)

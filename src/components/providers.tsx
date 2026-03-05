import type { FC, PropsWithChildren } from "react"
import { Provider as JotaiProvider } from "jotai"
import type { Store } from "jotai/vanilla/store"

export const Providers: FC<PropsWithChildren<{ store: Store }>> = ({
  store,
  children,
}) => {
  return (
    <JotaiProvider store={store}>
      {children}
    </JotaiProvider>
  )
}

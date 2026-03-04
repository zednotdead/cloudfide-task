import { render } from "vitest-browser-react"
import { SearchInput } from "../input"
import { SearchResults } from "../results"
import { Provider, createStore } from "jotai"
import { $filetree, $query } from "../../../stores"
import filetree from "../../../__test__/stubs/payload.json"
import type { NodeSchemaType } from "../../../domain/schema"
import type { FC, PropsWithChildren } from "react"
import type { Store } from "jotai/vanilla/store"
import { MemoryRouter } from "react-router-dom"

describe("Search", () => {
  let store: Store

  const wrapper: FC<PropsWithChildren> = ({ children }) => (
    <Provider store={store}>{children}</Provider>
  )

  const renderComponent = () =>
    render(
      <MemoryRouter>
        <SearchInput /> <SearchResults />
      </MemoryRouter>,
      { wrapper }
    )

  beforeEach(() => {
    store = createStore()
    store.set($query, "")
    store.set($filetree, filetree as NodeSchemaType)
  })

  it("renders", async () => {
    const rendered = await renderComponent()

    const searchbar = rendered.getByRole("search")
    await searchbar.fill("root")
  })
})

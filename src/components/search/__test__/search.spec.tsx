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
    <MemoryRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: false }}
    >
      <Provider store={store}>{children}</Provider>
    </MemoryRouter>
  )

  const renderComponent = () =>
    render(
      <div className="w-full flex flex-col">
        <SearchInput />
        <SearchResults />
      </div>,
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
    const searchresults = rendered.getByRole("list")
    await searchbar.fill("root/package")

    await expect
      .element(searchresults.getByText("/root/package.json"))
      .toBeInTheDocument()
  })

  it("reacts to input in ", async () => {
    const rendered = await renderComponent()

    const searchbar = rendered.getByRole("search")
    const searchresults = rendered.getByRole("list")
    await searchbar.fill("root/package")

    await expect
      .element(searchresults.getByText("/root/package.json"))
      .toBeInTheDocument()

    await searchbar.clear()
    await searchbar.fill("root/src/comp")

    await expect
      .element(searchresults.getByText("/root/package.json"))
      .not.toBeInTheDocument()

    await expect
      .element(searchresults.getByText("/root/src/components/Button.tsx"))
      .toBeInTheDocument()
  })
})

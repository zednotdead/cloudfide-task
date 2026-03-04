import { render, within } from "@testing-library/react"
import { SearchInput } from "../input"
import { SearchResults } from "../results"
import { Provider, createStore } from "jotai"
import { $filetree, $query } from "../../../stores"
import filetree from "../../../__test__/stubs/payload.json"
import type { NodeSchemaType } from "../../../domain/schema"
import type { FC, PropsWithChildren } from "react"
import type { Store } from "jotai/vanilla/store"
import { MemoryRouter } from "react-router-dom"
import userEvent from "@testing-library/user-event"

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
    const rendered = renderComponent()

    const searchbar = rendered.getByRole("search")
    await userEvent.type(searchbar, "root/package")

    const searchresults = rendered.getByRole("list")

    expect(
      within(searchresults).getByText("/root/package.json")
    ).toBeInTheDocument()
  })

  it("reacts to input in search bar", async () => {
    const rendered = renderComponent()

    const searchbar = rendered.getByRole("search")
    await userEvent.type(searchbar, "root/package")

    const searchresults = rendered.getByRole("list")

    expect(
      within(searchresults).getByText("/root/package.json")
    ).toBeInTheDocument()

    await userEvent.clear(searchbar)
    await userEvent.type(searchbar, "root/src/comp")

    expect(rendered.queryByText("/root/package.json")).toBeNull()
    expect(
      rendered.getByText("/root/src/components/Button.tsx")
    ).toBeInTheDocument()
  })
})

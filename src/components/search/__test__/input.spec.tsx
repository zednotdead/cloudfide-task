import type { Store } from "jotai/vanilla/store"
import type { FC, PropsWithChildren } from "react"
import { createStore, Provider } from "jotai"
import { render } from "@testing-library/react"
import { $query } from "../../../stores"
import { SearchInput } from "../input"
import { userEvent } from "@testing-library/user-event"

describe("SearchInput", () => {
  let store: Store

  const wrapper: FC<PropsWithChildren> = ({ children }) => (
    <Provider store={store}>{children}</Provider>
  )

  const renderComponent = () => render(<SearchInput />, { wrapper })

  beforeEach(() => {
    store = createStore()
    store.set($query, "")
  })

  it("renders component", async () => {
    const rendered = renderComponent()

    const searchInput = rendered.getByRole("search")
    expect(searchInput).toBeInTheDocument()
  })

  it("renders component with stored query", async () => {
    const STORED_QUERY = "zażółć gęślą jaźń"
    store.set($query, STORED_QUERY)
    const rendered = renderComponent()

    const searchInput = rendered.getByRole("search")
    expect(searchInput).toBeInTheDocument()
    expect(searchInput).toHaveValue(STORED_QUERY)
  })

  it("changes value of atom on user input", async () => {
    const STORED_QUERY = "zażółć gęślą jaźń"
    const INPUTTED_QUERY = "chrząszcz brzmi w trzcinie"
    store.set($query, STORED_QUERY)
    const rendered = renderComponent()

    const searchInput = rendered.getByRole("search")
    expect(searchInput).toBeInTheDocument()
    expect(searchInput).toHaveValue(STORED_QUERY)

    await userEvent.clear(searchInput)
    await userEvent.type(searchInput, INPUTTED_QUERY)

    expect(searchInput).toHaveValue(INPUTTED_QUERY)
    expect(store.get($query)).toStrictEqual(INPUTTED_QUERY)
  })
})

import { Provider, createStore } from "jotai"
import type { Store } from "jotai/vanilla/store"
import type { FC, PropsWithChildren } from "react"
import { render } from "vitest-browser-react"
import { SearchResults } from "../results"
import { MemoryRouter } from "react-router-dom"
import { $filetree, $query } from "../../../stores"
import filetree from "../../../__test__/stubs/payload.json"
import type { NodeSchemaType } from "../../../domain/schema"

describe("SearchResults", () => {
  let store: Store

  const wrapper: FC<PropsWithChildren> = ({ children }) => (
    <MemoryRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: false }}
    >
      <Provider store={store}>{children}</Provider>
    </MemoryRouter>
  )

  const renderComponent = () => render(<SearchResults />, { wrapper })

  beforeEach(() => {
    store = createStore()
    store.set($query, "")
    store.set($filetree, null)
  })

  it("does not render when filetree is empty", async () => {
    const rendered = await renderComponent()

    expect(rendered.asFragment()).toMatchInlineSnapshot("<DocumentFragment />")
  })

  describe("filled filetree", () => {
    beforeEach(() => {
      store.set($filetree, filetree as NodeSchemaType)
    })

    it("does not render when query is empty", async () => {
      const rendered = await renderComponent()

      expect(rendered.asFragment()).toMatchInlineSnapshot(
        "<DocumentFragment />"
      )
    })

    it("renders results when query is set", async () => {
      store.set($query, "root/package")
      const rendered = await renderComponent()

      await expect.element(rendered.getByText("/root/src")).not.toBeInTheDocument()
      await expect.element(rendered.getByText("/root/package.json")).toBeInTheDocument()
      await expect.element(rendered.getByRole("list")).toMatchScreenshot()
    })
  })
})

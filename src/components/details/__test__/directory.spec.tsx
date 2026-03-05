/*
Widok szczegółów folderu

- Nazwa
- Liczba bezpośrednich dzieci
- Całkowity rozmiar wszystkich plików w podrzewie
- Lista dzieci z linkami
*/
import { render, within, screen } from "@testing-library/react"
import type { FC, PropsWithChildren } from "react"
import { MemoryRouter } from "react-router-dom"
import { DirectoryDetails } from "../directory"
import { convertToInode, type DirectoryNode } from "@/domain/model"
import stub from "@/__test__/stubs/payload.json"
import type { NodeSchemaType } from "@/domain/schema"
import { expect } from "vitest"
import { formatBytes } from "@/utils/formatBytes"

describe("DirectoryDetails", () => {
  const ft = convertToInode(stub as unknown as NodeSchemaType)
  const name = "root"
  const path = `/${name}`
  const size = "1.8 KB"
  const directorynode = ft.inodes.get(path)! as DirectoryNode

  const wrapper: FC<PropsWithChildren> = ({ children }) => (
    <MemoryRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: false }}
    >
      {children}
    </MemoryRouter>
  )

  const renderComponent = (node: DirectoryNode) => {
    return render(<DirectoryDetails node={node} />, { wrapper })
  }

  beforeEach(() => {
    renderComponent(directorynode)
  })

  it("shows name of the directory", () => {
    expect(screen.getByTestId("node-details-name")).toHaveTextContent(path)
  })

  it("shows total file size of all files", () => {
    expect(screen.getByTestId("node-details-size")).toHaveTextContent(size)
  })

  it("shows child count", () => {
    const children = screen.getByTestId("node-details-children")
    const heading = within(children).getByRole("heading")
    expect(heading).toHaveTextContent("Children (2):")
  })

  it("shows list of children with links", () => {
    const children = screen.getByTestId("node-details-children")
    const childrenList = within(children).getByRole("list")

    expect(childrenList.childElementCount).toBe(2)
  })

  it.each(directorynode.children)("link is correct ($path)", (child) => {
    const children = screen.getByTestId("node-details-children")
    const childrenList = within(children).getByRole("list")

    const listentry = within(childrenList).getByRole("listitem", {
      name: child.name,
    })
    const link = within(listentry).getByRole("link")

    expect(link).toHaveAttribute("href", child.path)
    expect(link).toHaveTextContent(`${child.name} ${formatBytes(child.size)}`)
  })
})

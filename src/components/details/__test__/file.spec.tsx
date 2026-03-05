import { render, screen } from "@testing-library/react"
import type { FC, PropsWithChildren } from "react"
import { MemoryRouter } from "react-router-dom"
import { FileDetails } from "../file"
import { convertToInode, type FileNode } from "@/domain/model"
import stub from "@/__test__/stubs/payload.json"
import type { NodeSchemaType } from "@/domain/schema"
import { expect } from "vitest"

describe("FileDetails", () => {
  const ft = convertToInode(stub as unknown as NodeSchemaType)
  const size = "300 B"
  const name = "package.json"
  const path = `/root/${name}`
  const filenode = ft.inodes.get(path)! as FileNode

  const wrapper: FC<PropsWithChildren> = ({ children }) => (
    <MemoryRouter
      future={{ v7_relativeSplatPath: true, v7_startTransition: false }}
    >
      {children}
    </MemoryRouter>
  )

  const renderComponent = (node: FileNode) => {
    return render(<FileDetails node={node} />, { wrapper })
  }

  beforeEach(() => {
    renderComponent(filenode)
  })

  it("shows name of the file", () => {
    expect(screen.getByTestId("node-details-name")).toHaveTextContent(name)
  })

  it("shows file size, formatted", () => {
    expect(screen.getByTestId("node-details-size")).toHaveTextContent(`Size: ${size}`)
  })

  it("shows full path", () => {
    expect(screen.getByTestId("node-details-path")).toHaveTextContent(`Full path: ${path}`)
  })
})

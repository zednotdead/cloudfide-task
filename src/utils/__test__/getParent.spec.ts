import { getParentOfPath } from "../getParent"

describe("getParent", () => {
  it("gets the path's parent", () => {
    const input = "/root/deeply/nested/path"
    const expected = "/root/deeply/nested"

    const result = getParentOfPath(input)
    expect(result).toBe(expected)
  })
  
  it("if it's the top level, return null", () => {
    const input = "/root"

    const result = getParentOfPath(input)
    expect(result).toBeNull()
  })
})

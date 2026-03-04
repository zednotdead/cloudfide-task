import { formatBytes } from "../formatBytes";

describe("formatBytes", () => {
  it("output bytes if below 0.5 KB", () => {
    const input = 511;
    const expected = "511 B"

    const result = formatBytes(input)
    expect(result).toBe(expected)
  })

  it("output fractions of kilobytes if above or equal to 0.5 KB", () => {
    const input = 512;
    const expected = "0.5 KB"

    const result = formatBytes(input)
    expect(result).toBe(expected)
  })

  it("output kilobytes if below 0.5 MB", () => {
    const input = 511 * 1024;
    const expected = "511 KB"

    const result = formatBytes(input)
    expect(result).toBe(expected)
  })

  it("output fractions of megabytes if above or equal to 0.5 MB", () => {
    const input = 512 * 1024;
    const expected = "0.5 MB"

    const result = formatBytes(input)
    expect(result).toBe(expected)
  })

  it("outputs megabytes even when gigabytes would be shown", () => {
    const input = 1024 * 1024 * 1024;
    const expected = "1024 MB"

    const result = formatBytes(input)
    expect(result).toBe(expected)
  })
})

const FORMAT_BYTES = ["B", "KB", "MB"]

export function formatBytes(x: number): string {
  let amount = x
  let magnitude = 0

  while (magnitude < FORMAT_BYTES.length - 1) {
    if (x < 0.5 * 1024 ** (magnitude + 1)) {
      break
    } else {
      amount /= 1024
    }

    magnitude++
  }

  return `${Math.round(amount * 10) / 10} ${FORMAT_BYTES[magnitude]}`
}

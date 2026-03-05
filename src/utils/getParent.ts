export function getParentOfPath(path: string): string | null {
  const segments = path.split("/")
  segments.pop()
  
  if (segments.length === 1) {
    return null
  }

  const newPath = segments.join("/")

  return newPath
}

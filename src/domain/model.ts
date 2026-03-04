import type { NodeSchemaType } from "./schema"

export interface DirectoryNode {
  name: string
  path: string
  size: number
  children: Inode[]
}

export interface FileNode {
  name: string
  path: string
  size: number
}

export type Inode =
  | ({ type: "folder" } & DirectoryNode)
  | ({ type: "file" } & FileNode)

export function convertToInode(
  node: NodeSchemaType,
): { root: Inode, inodes: Map<string, Inode> } {
  const inodes: Map<string, Inode> = new Map()

  const mapToInode = (node: NodeSchemaType, parentPath?: string): Inode => {
    const path = `${parentPath ?? ""}/${node.name}`
    let inode: Inode
    let size

    if (node.type === "file") {
      inode = {
        type: "file",
        name: node.name,
        path,
        size: node.size,
      }
    } else {
      const children: Inode[] = []
      size = 0

      for (const child of node.children) {
        const converted = mapToInode(child, path)
        size += converted.size
        children.push(converted)
      }

      inode = {
        type: "folder",
        name: node.name,
        size,
        children,
        path,
      }
    }

    inodes.set(path, inode)
    return inode
  }

  const inode = mapToInode(node)

  return { root: inode, inodes }
}

import { redirect, useParams } from "react-router-dom"
import { FileDetails } from "@/components/details/file"
import { DirectoryDetails } from "@/components/details/directory"
import { useAtomValue } from "jotai"
import { $inodetree } from "@/stores"

const NodeDetailsPage = () => {
  const params = useParams()
  const ft = useAtomValue($inodetree)
  const { "*": path } = params
  const data = path ? ft?.inodes.get("/" + path) : undefined

  if (!data) {
    redirect("/tree")
    return null
  }

  const details =
    data.type === "file" ? (
      <FileDetails node={data} />
    ) : (
      <DirectoryDetails node={data} />
    )

  return details
}

export default NodeDetailsPage

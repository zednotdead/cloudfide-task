import { useContext } from "react"
import { redirect, useParams } from "react-router-dom"
import { FileTreeContext } from "../context/FileTreeContext"
import { FileDetails } from "../components/details/file"
import { DirectoryDetails } from "../components/details/directory"

const NodeDetailsPage = () => {
  const params = useParams()
  const { files } = useContext(FileTreeContext)
  const { "*": path } = params
  const data = path ? files?.get("/" + path) : undefined

  if (!data) {
    redirect("/tree")
    return null
  }

  return data.type === "file" ? (
    <FileDetails node={data} />
  ) : (
    <DirectoryDetails node={data} />
  )
}

export default NodeDetailsPage

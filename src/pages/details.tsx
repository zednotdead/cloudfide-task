import { useContext, type FC } from "react";
import { useParams } from "react-router-dom";
import { FileTreeContext } from "../context/FileTreeContext";

const NodeDetailsPage: FC = () => {
  const params = useParams()
  const { files } = useContext(FileTreeContext)
  const { "*": path } = params
  const data = path ? files?.get("/" + path) : null

  return data ? JSON.stringify(data) : "404"
}

export default NodeDetailsPage

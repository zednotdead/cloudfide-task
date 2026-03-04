import { createBrowserRouter } from "react-router-dom"
import UploadJsonPage from "./pages/index"
import FileTreeJsonPage from "./pages/tree"
import NodeDetailsPage from "./pages/details"
import { action as indexAction } from "./pages/index/action"
import { loader as indexLoader } from "./pages/index/loader"
import { loader as treeLoader } from "./pages/tree.loader"
import TreeLayout from "./layouts/tree"

const router = createBrowserRouter([
  {
    path: "/",
    element: <UploadJsonPage />,
    action: indexAction,
    loader: indexLoader,
  },
  {
    element: <TreeLayout />,
    children: [
      {
        path: "/tree",
        element: <FileTreeJsonPage />,
        loader: treeLoader,
      },
      {
        path: "/*",
        element: <NodeDetailsPage />,
      },
    ],
  },
])

export default router

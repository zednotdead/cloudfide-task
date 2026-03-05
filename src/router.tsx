import { createBrowserRouter } from "react-router-dom"
import UploadJsonPage from "./pages/index"
import FileTreeJsonPage from "./pages/tree"
import NodeDetailsPage from "./pages/details"
import { action as indexAction } from "./pages/index/action"
import FileTreeLayout from "./layouts/tree"
import { redirectIfFiletreeEmpty } from "./utils/redirectIfFiletreeEmpty"
import { redirectIfFiletreePopulated } from "./utils/redirectIfFiletreePopulated"
import { store } from "./stores"

const router = createBrowserRouter([
  {
    path: "/",
    index: true,
    element: <UploadJsonPage />,
    action: indexAction(store),
    loader: () => redirectIfFiletreePopulated(store),
  },
  {
    element: <FileTreeLayout />,
    children: [
      {
        path: "/tree",
        element: <FileTreeJsonPage />,
        loader: () => redirectIfFiletreeEmpty(store),
      },
      {
        path: "/*",
        element: <NodeDetailsPage />,
        loader: () => redirectIfFiletreeEmpty(store),
      },
    ],
  },
])

export default router

import { createBrowserRouter,RouterProvider} from "react-router-dom"
import MainContent from "./Page/MainContent"
import About from "./Page/About"
import Layout from "./Layout"

const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        index: true,
        element: <MainContent/>,
      },
      {
        path: "about",
        element: <About></About>,
      },
    ]
  }
])
function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
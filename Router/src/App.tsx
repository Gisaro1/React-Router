import { createBrowserRouter,RouterProvider} from "react-router-dom"
import MainContent from "./Page/MainContent"
import About from "./Page/About"
import Vans from "./Page/Vans"
import Layout from "./Layout"
import VanDetails from "./Page/VanDetails"
import Host from "./Page/Host"
import LayoutHost from "./Page/Host/LayoutHost"
import Dashboard from "./Page/Host/Dashboard"
import Income from "./Page/Host/Income"
import Reviews from "./Page/Host/Reviews"
import Hvans from "./Page/Host/Hvans"
import './Page/Server'

const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {index: true,element: <MainContent/>},
      {path: "about",element: <About></About>},
      {path: "vans",element:<Vans></Vans>},
      {path: "vans/:id",element:<VanDetails></VanDetails>},
      {path: "host",element:<Host></Host>},
      {
        path:"/host",
        element:<LayoutHost></LayoutHost>,
        children:[
          {index:true,element:<Dashboard></Dashboard>},
          {path:"income",element:<Income></Income>},
          {path:"reviews",element:<Reviews></Reviews>},
          {path:"vans",element:<Hvans></Hvans>},
        ]
      }
    ]
  },
])
function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
import { createBrowserRouter,RouterProvider,Outlet } from "react-router-dom"
import Header from "./Page/Header"
import Footer from "./Page/Footer"
import MainContent from "./Page/MainContent"
function Layout() {
  return (
    <div className="bg-red-700 min-h-screen flex flex-col justify-between">
      <Header></Header>
      <main className="grow">
        <Outlet />
      </main>
      <Footer></Footer>
    </div>
  )
}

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
        element: <div className="text-white p-4">About Page Content</div>,
      },
    ]
  },
  {
    path:'/',
    element:<Footer/>
  }
])
function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
import {Outlet } from "react-router-dom"
import Header from "./Page/Header"
import Footer from "./Page/Footer"
function Layout() {
  return (
    <div className="bg-white min-h-screen flex flex-col justify-between">
      <Header></Header>
      <main className="grow">
        <Outlet />
      </main>
      <Footer></Footer>
    </div>
  )
}

export default Layout
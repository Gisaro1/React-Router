import {Outlet } from "react-router-dom"
import HeaderHost from "./HeaderHost"
function LayoutHost() {
  return (
    <div className="bg-[#FFF7ED]">
        <HeaderHost></HeaderHost>
        <Outlet></Outlet>
    </div>
  )
}

export default LayoutHost
import {Outlet } from "react-router-dom"
import HeaderHost from "./HeaderHost"
function LayoutHost() {
  return (
    <div>
        <HeaderHost></HeaderHost>
        <Outlet></Outlet>
    </div>
  )
}

export default LayoutHost
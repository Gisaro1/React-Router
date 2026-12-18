import{NavLink} from 'react-router-dom'
function HeaderHost() {
    const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative inline-block cursor-pointer transition-colors duration-300 hover:text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-black after:transition-all after:duration-300 ${
      isActive ? "text-black font-bold after:w-full" : "text-[#4D4D4D] after:w-0 hover:after:w-full"
    }`
  return (
    <nav className="bg-[#FFF7ED] gap-6 px-6 py-4  text-lg font-semibold flex items-center justify-center">
      <NavLink to="/host" end className={linkClass}>
        Dashboard
      </NavLink>
      <NavLink to="/host/income" className={linkClass}>
        Income
      </NavLink>
      <NavLink to="/host/vans" className={linkClass}>
        Vans
      </NavLink>
      <NavLink to="/host/reviews" className={linkClass}>
        Reviews
      </NavLink>
    </nav>
  )
}

export default HeaderHost
import { Link, NavLink } from "react-router-dom"

function Header() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative inline-block cursor-pointer transition-colors duration-300 hover:text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-black after:transition-all after:duration-300 ${
      isActive
        ? "text-black font-bold after:w-full"
        : "text-[#4D4D4D] after:w-0 hover:after:w-full"
    }`
    const items = [{label:"host",name:"Host"},{label:"about",name:"About"},{label:"vans",name:"Vans"}]
  return (
    <header className="bg-[#FFF7ED] h-16 flex items-center justify-between px-8">
      <Link to="." className="font-bold text-2xl">
        #VANLIFE
      </Link>
      <nav className="flex items-center justify-center gap-5 text-lg">
        {items.map(item => (
        <NavLink to={item.label} key={item.label} end = {item.label === 'host'} className={linkClass}>{item.name}</NavLink>
        ))}
      </nav>
    </header>
  )
}

export default Header

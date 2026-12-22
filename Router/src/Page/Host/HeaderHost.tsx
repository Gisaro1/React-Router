import{NavLink} from 'react-router-dom'
function HeaderHost() {
    const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative inline-block cursor-pointer transition-colors duration-300 hover:text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-black after:transition-all after:duration-300 ${
      isActive ? "text-black font-bold after:w-full" : "text-[#4D4D4D] after:w-0 hover:after:w-full"
    }`
    const items = [{label:".",name:"Dashboard"},{label:"income",name:"Income"},{label:"vans",name:"Vans"},{label:"reviews",name:"Reviews"}]
  return (
    <nav className="bg-[#FFF7ED] gap-6 px-6 py-4  text-lg font-semibold flex items-center justify-center">
      {items.map(item => (
        <NavLink key={item.label} end = {item.label === '.'} to={item.label} className={linkClass}>{item.name}</NavLink>
      ))}
    </nav>
  )
}

export default HeaderHost
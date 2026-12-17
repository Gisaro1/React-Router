import{Link,NavLink} from 'react-router-dom'
function Header() {
  return (
    <div className="bg-[#FFF7ED] h-16 flex items-center justify-between px-8">
        <Link to= "/" className="font-bold text-2xl">#VANLIFE</Link>
        <div className="flex items-center justify-center gap-5 text-[#4D4D4D] text-lg">
            <NavLink to='/about' className="relative inline-block cursor-pointer transition-colors duration-700 hover:text-black! after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-black after:transition-all after:duration-700 hover:after:w-full"
            > About</NavLink>
            <NavLink to= '/vans' className="relative inline-block cursor-pointer transition-colors duration-700 hover:text-black! after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-black after:transition-all after:duration-700 hover:after:w-full"
            >Vans</NavLink>
        </div>
    </div>
  )
}

export default Header

import { NavLink } from 'react-router-dom'
import Background from '../Page/Assets/image 53.png'
function MainContent() {
  return (
    <div style={{ backgroundImage: `url(${Background})` }}
      className="h-[543.7px] w-full bg-cover bg-center bg-no-repeat flex items-center justify-center text-white">
        <div className='w-124'>
            <p className='text-4xl font-bold flex '>
                You got the travel plans, we got the travel vans.
            </p>
            <p className='pt-4 text-xl pb-8'>
                Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.
            </p>
            <NavLink to="/vans" className='bg-[#FF8C38] w-124 p-3 rounded-lg'>Find your van</NavLink>
        </div>
    </div>
  )
}

export default MainContent
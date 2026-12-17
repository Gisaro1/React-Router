import { NavLink } from 'react-router-dom'
import Abouti from '../Page/Assets/About.png'
function About() {
  return (
    <div className='flex items-center justify-center flex-col'>
        <img src={Abouti} alt=""  className='h-88.5 w-full'/>
        <div className='pt-7 w-124'>
            <p className='text-3xl font-bold flex'>Don’t squeeze in a sedan when you could relax in a van.</p>
            <p className='pt-5'>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                (Hitch costs extra 😉)
            </p>
            <p className='pt-4'>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
        </div>
        <div className='bg-[#FFCC8D] flex flex-col gap-3 w-124 mt-8 p-5 rounded-lg mb-8'>
            <p className='font-bold text-xl w-72'>Your destination is waiting.
            Your van is ready.
            </p>
            <NavLink to= '/vans' className='py-2 w-40 px-4 text-white font-semibold rounded-md mt-7 mb-4 bg-[#161616]'>Explore our vans</NavLink>
        </div>
    </div>
  )
}

export default About
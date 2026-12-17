import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { twMerge } from "tailwind-merge"
interface User {
    id: string
    name: string
    price: number
    description: string
    imageUrl:string
    type:string
}

export function Card({Text,className}:{Text:string,className?:string}) {
  return (
    <div className={twMerge("cursor-pointer transition duration-700 hover:text-[#FFF7ED] bg-[#FFEAD0] capitalize w-fit px-4 py-1.5 rounded-md text-[#63605D]",className)}>{Text}</div>
  )
}


function Vans() {
    const [data,setData] = useState<User[]>([])
    const [dataLoaded,setDataLoaded] = useState(false)
    useEffect(() => {
        fetch('/api/vans')
            .then((res) => res.json())
            .then((data) => {
                setData(data.vans)
                setDataLoaded(true)
            })
    },[])
    if(!dataLoaded){
        return(
            <>Please wait a little longer .........</>
        )
    }
  return (
  <div className="bg-[#FFF7ED] min-h-screen p-6 flex items-center flex-col gap-4">
    <h1 className="text-2xl font-bold">Explore our van options</h1>
    <div className="flex gap-8 items-end">
        <div className="flex gap-3">
            <Card className="hover:bg-[#E17654]" Text="Simple"></Card>
            <Card className="hover:bg-[#161616]"Text="Luxury"></Card>
            <Card className="hover:bg-[#115E59]" Text="Rugged"></Card>
        </div>
        <p className="underline decoration-[#63605D] text-[#63605D]">Clear Filter</p>
    </div>
    <div className="grid grid-cols-2 gap-4 w-fit mx-auto">
    {data.map((item) => (
      <div key={item.id} className="cursor-pointer rounded-lg shadow-lg overflow-hidden bg-white w-48">
        <Link to={`/vans/${item.id}`} className="flex flex-col items-start gap-2 p-3 bg-white">
          <img className="h-44 w-44 object-cover rounded-lg" src={item.imageUrl} alt={item.name}/>
          <div className="flex items-center justify-between w-full gap-2">
            <p className="text-sm font-semibold">{item.name}</p>
            <p className="text-[#4c4747] text-sm">${item.price}/day</p>
          </div>
          <Card Text={item.type} className={item.type === "luxury" ? "bg-[#161616] text-[#FFF7ED]" : item.type === 'rugged' ? "bg-[#115E59] text-[#FFF7ED]":item.type === 'simple' ? "bg-[#E17654] text-[#FFF7ED] ":""}></Card>
        </Link>
      </div>
    ))}
    </div>
  </div>
)
}

export default Vans
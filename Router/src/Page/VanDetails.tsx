import { useEffect, useState } from "react"
import { useParams,Link } from "react-router-dom"
import { Card } from "./Vans"
interface Van {
    id: string
    name: string
    price: number
    description: string
    imageUrl:string
    type:string
}
function VanDetails() {
  const {id} = useParams()
  const[van,setVan] = useState<Van|null>(null)
  useEffect(()=> {
    fetch(`/api/vans/${id}`)
      .then(res => res.json())
      .then(data => {
        setVan(data.van)
      })
  },[id])
  if(!van){
    return <>something is getting ready......</>
  }
  return (
    <div className="bg-[#FFF7ED] min-h-screen p-6">
      <Link to='/vans'><p className="pb-2 underline decoration-[#161616] cursor-pointer w-150 mx-auto">Back to all vans</p></Link>
      <div className=" text-[#161616] flex flex-col items-start gap-4 w-150 mx-auto rounded-xl shadow-lg p-3">
        <img className="h-120 w-150 object-cover rounded-md self-center" src={van.imageUrl} alt="" />
        <Card Text={van.type} className=" text-white bg-[#E17654]"></Card>
        <h2 className="text-3xl font-bold">{van.name}</h2>
        <p className="flex items-center"><p className="font-bold text-lg">${van.price}</p>/day</p>
        <p className="text-[#333231]">{van.description}</p>
        <div className="bg-[#FF8C38] w-full text-white text-lg font-semibold flex items-center justify-center py-2 rounded-md mb-2"><p>Rent this van</p></div>
      </div>
    </div>
  )
}

export default VanDetails
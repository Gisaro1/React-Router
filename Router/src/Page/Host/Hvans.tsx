import { useEffect, useState } from "react"

interface User {
    id: string
    name: string
    price: number
    description: string
    imageUrl:string
    type:string
}

function Hvans() {
    const [data,setData] = useState<User[]>([])
    const [dataLoaded,setDataLoaded] = useState(false)
    useEffect(() => {
        fetch('/api/vans')
            .then(res => res.json())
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
    <div className="flex items-center flex-col">
        <h1 className="pt-3 text-2xl font-bold">Your Listed vans</h1>
        <div className="flex items-center flex-col">
            {data.map((item) => (
                <div key={item.id} className="flex bg-white my-3 w-100 p-2 rounded-lg shadow-lg gap-4">
                    <img className="h-18 rounded-md" src={item.imageUrl} alt="" />
                    <div className="flex flex-col gap-1">
                        <p className="text-lg font-bold">{item.name}</p>
                        <p className="text-gray-500">${item.price}/day</p>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Hvans
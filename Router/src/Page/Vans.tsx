import { useEffect, useState } from "react"

interface User {
    id: string
    name: string
    price: number
    description: string
    imageUrl:string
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
    <div>
        {data.map(item => (
            <div key={item.id}>
                <img src={item.imageUrl} alt="" />
                <p>{item.name}</p>
                <p>{item.description}</p>
                <p>{item.price}</p>
            </div>
        ))}
    </div>
  )
}

export default Vans
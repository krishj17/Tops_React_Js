import { useEffect, useState } from "react"

function LoadDataOnClick() {
    const [data, setData] = useState(null);
    
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(resp => resp.json())
        .then(data => setData(data.slice(0,5)))
    }, [])

    return (
        <div>
            <h1 className="text-xl font-bold">Load Data Automatically</h1>
            <div>
                {
                    data && data.map((item)=>(
                        <div key={item.id}>{item.title}</div>
                    ))
                }
            </div>
        </div>
    )    
}

export default LoadDataOnClick
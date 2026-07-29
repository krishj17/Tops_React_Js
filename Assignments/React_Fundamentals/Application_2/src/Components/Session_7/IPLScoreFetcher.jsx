import { useEffect, useState } from "react"

function IPLScoreFetcher() {
    const [data, setData] = useState({});
    
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(resp => resp.json())
        .then(data => setData(data[0]))
    }, [])

    return (
        <div>
            <h1 className="text-xl font-bold">Match Headline</h1>
            <div>{data.title}</div>
        </div>
    )
}

export default IPLScoreFetcher
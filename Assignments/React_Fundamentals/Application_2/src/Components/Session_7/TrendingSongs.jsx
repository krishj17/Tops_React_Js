import { useEffect } from "react"

function TrendingSongs() {
    useEffect(()=>{
        console.log("Component Mounted.")
    }, [])
    return (
        <div>Trending Songs</div>
    )
}

export default TrendingSongs
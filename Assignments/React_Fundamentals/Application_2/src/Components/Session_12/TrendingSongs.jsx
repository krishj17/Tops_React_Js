import { useEffect, useState } from "react";

function TrendingSongs() {
    const [data, setData] = useState([]);

    async function fetchSongs(){   
        try{
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data = await response.json();
            setData(data);
        } catch(error){
            console.log("ERROR: ", error);
            setData([{title: "Error Loading Data"}])
        }
    }

    useEffect(()=>{
        fetchSongs()
    }, [])

    return (
        <div>
            <h1 className="text-xl mt-2">Trending Songs</h1>
            <button className="bg-gray-400 px-2 py-1" onClick={()=> fetchSongs()}>Refresh</button>
            <button></button>
            <div>
                <ul>
                    {  
                        data.slice(0,3).map((item, idx) => (
                            <li key={idx}><span>{item.title}</span></li>
                        ))
                    }       
                </ul>
            </div>
        </div>
    )
}

export default TrendingSongs
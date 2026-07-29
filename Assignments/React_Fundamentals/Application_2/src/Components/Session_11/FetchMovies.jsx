import axios from "axios";
import { useState } from "react";



function FetchMovies() {
    const [moviesData, setMoviesData] = useState([]);
    const [fetchStatus, setFetchStatus] = useState("");

    async function fetchMovies(){   
        try{
            setFetchStatus("fetching")
            const response = await axios.get("https://potterapi-fedeperin.vercel.app/en/books", {
                timeout: 5000,   
            });
            const data = response.data;
            setFetchStatus("success");
            setMoviesData(data);
        } catch(error){
            console.log("ERROR: ", error);
            setFetchStatus("error");
        }
    }

    return (
        <div>
            <h1 className="text-xl mt-2">FetchMovies</h1>
            <button className="bg-gray-400 px-2 py-1" onClick={()=> fetchMovies()}>Fetch</button>
            <div>
                <h2 className="text-lg">Movies</h2>
                <ul>
                    {
                        fetchStatus == "fetching" 
                        ?
                            <li>Loading...</li>
                        : fetchStatus == "error" 
                        ?
                            <li>Error loading data</li>
                        : fetchStatus == "success"
                        ?
                            moviesData.slice(0,5).map(item => (
                                <li key={item.index}><span>{item.index}</span> - <span>{item.title}</span></li>
                            ))
                        :
                            null
                    }       
                </ul>
            </div>
        </div>
    )
}

export default FetchMovies
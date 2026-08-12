import { useState } from "react"
import { useSearchMovies } from "./useSearchMovies";

function SearchMovie() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeQuery, setActiveQuery] = useState("");
    // const { data, loading, error } = useSearchMovies(activeQuery);
    const { data, loading } = useSearchMovies(searchQuery);
    // const handleSearch = () => {
    //     if (searchQuery.trim()) {
    //       setActiveQuery(searchQuery);
    //     }
    // };

    return (
        <div>
            <div>
                {/* <input type="text" placeholder="Search" className="bg-white px-2 py-1 rounded-2xl focus:outline-0"
                    value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)} 
                /> */}
                {/* <button className="ml-2 bg-blue-300 px-2 py-1 rounded-2xl hover:bg-blue-400"
                    onClick={()=> handleSearch()}
                >Search</button> */}
                <input type="text" placeholder="Search" className="bg-white px-2 py-1 rounded-2xl focus:outline-0"
                    value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)} 
                />
            </div>
            <div>
                <ul>
                    {
                        loading 
                        ? 
                            <li>Loading Data...</li> 
                        :
                            data && data.length > 0
                            ?
                                data.map((item)=> (
                                    <li key={item.imdbID}>{item.Title}</li>
                                ))
                            :
                                <li>No Data found</li>
                    }
                </ul>
            </div>
        </div>
    )
}

export default SearchMovie
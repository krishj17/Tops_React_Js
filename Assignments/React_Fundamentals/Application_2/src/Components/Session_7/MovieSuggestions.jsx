import { useEffect, useState } from "react";

function MovieSuggestions() {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState([]);
    
    useEffect(()=>{
        setTimeout(()=>{
            fetch("https://jsonplaceholder.typicode.com/users")
            .then(resp => resp.json())
            .then(data => {
                setData(data);
                setLoading(false);
            });
        }, 2000);
    }, []);

    return (
        <div>
            <h1 className="text-xl font-bold">Movie Suggestions</h1>
            { 
                loading 
                ? 
                    <p>Loading Data</p>
                :
                    <ul>
                        {data && data.map((item)=>(
                            <li key={item.id}>{item.name}</li>
                        ))}
                    </ul>
            }
        </div>
    )
}

export default MovieSuggestions
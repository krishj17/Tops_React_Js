import { useEffect, useState } from "react"

export const useFetchData = ()=>{
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(()=>{
        async function fetchSongs(){
            try {
                setLoading(true);
                const response = await fetch("https://api.sampleapis.com/movies/drama");
                const data = await response.json();
                setData(data);
            } catch (error) {
                setError(error);      
            } finally {
                setLoading(false);
            };
        };
        fetchSongs()
    }, []);

    return { loading, data, error }
}
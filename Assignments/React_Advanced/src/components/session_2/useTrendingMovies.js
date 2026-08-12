import { useEffect, useState } from "react"

export const useTrendingMovies = ()=>{
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(()=>{
        async function fetchMovies(){
            try {
                setLoading(true);
                const response = await fetch("https://api.sampleapis.com/movies/action-adventure");
                const data = await response.json();
                setData(data);
            } catch (error) {
                setError(error);      
            } finally {
                setLoading(false);
            };
        };
        fetchMovies()
    }, []);

    return { loading, data, error }
}
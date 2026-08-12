import { useEffect, useState } from "react";

const apiKey = import.meta.env.VITE_OMDB_API_KEY;

export const useSearchMovies = (query)=>{
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(()=>{
        if (!query.trim()) return;

        const timer = setTimeout(async ()=> {
            try {
                setLoading(true);
                const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`);
                const data = await response.json();
                setData(data.Search);
            } catch (error) {
                setError(error);   
            } finally {
                setLoading(false);
            }
        }, 600);
        
        return () => clearTimeout(timer);

    }, [query]);

    useEffect(()=>{
        console.log("data changed: ", data);
    }, [data])

    return { data, loading, error };
};
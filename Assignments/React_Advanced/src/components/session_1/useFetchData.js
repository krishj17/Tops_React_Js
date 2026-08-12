import { useEffect, useState } from "react"

export const useFetchData = (url)=>{
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [error, setError] = useState(null);

    useEffect(()=>{
        async function fetchData() {
            setLoading(true)
            try {
                const response = await fetch(url);
                const data = await response.json();
                setData(data)
            } catch (error) {
                setError(error)
            } finally {
                setLoading(false)
            }
        }
        fetchData();
    }, [url])

    return { loading, data, error };
}
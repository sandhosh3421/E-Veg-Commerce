import { useEffect } from "react";
import { useState } from "react"


const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');

    useEffect(()=>{
            fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Failed to fetch Error");
                }
                return response.json();
            }).then(data => setData(data))
            .catch(error => {
                setError(error.message);
            })
    }, []);

    return [data, error]
}

export default useFetch
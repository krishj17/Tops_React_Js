import { useState } from "react"

export const useCurrentTime = ()=>{
    const [time, setTime] = useState(null);

    setInterval(() => {
        const currTime = new Date().toLocaleTimeString();
        currTime
        setTime(currTime)
    }, 1000);

    return { time }
}
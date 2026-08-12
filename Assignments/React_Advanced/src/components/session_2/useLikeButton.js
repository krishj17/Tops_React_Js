import { useState } from "react"

export const useLikeButton = (initialLike=false, initialCount=0)=>{
    const [liked, setLiked] = useState(initialLike);
    const [count, setCount] = useState(initialCount);

    const toggleLike = () =>{
        setLiked(prev => !prev);
        setCount(prev => (liked ? prev-1 : prev+1));
    }

    return { liked, count, toggleLike }
}
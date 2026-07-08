import { useState } from "react"

function LikeButton() {
    const [likeCount, setLikeCount] = useState(0);
    return (
        
        <div className="border-2 p-1">
            <h2 className="text-3xl font-semibold">User Like</h2>
            <button className="bg-transparent hover:bg-blue-300 py-2 px-4 rounded-2xl" 
                onClick={()=> setLikeCount(likeCount+1)}
            >❤️</button>
            <span className="font-bold text-lg">Count: {likeCount}</span>
        </div>
    )
}

export default LikeButton
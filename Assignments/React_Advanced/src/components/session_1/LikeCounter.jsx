import { useState } from "react"

function LikeCounter() {
    const [like, setLike] = useState(0);
    return (
        <div>
            <button className="bg-blue-300 px-2 border-2"
                onClick={()=> setLike((prev)=> prev+1)}
            >Like</button>
            <div>Count: {like}</div>
        </div>
    )
}

export default LikeCounter
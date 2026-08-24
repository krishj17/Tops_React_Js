import React from "react"

const LikeButton = React.memo(({ pid, likes, handleLike }) => {
    console.log("like button comp")
    return (
        <div>
            <span>Count: {likes}</span>
            <button className="bg-blue-200 px-2 py-1" onClick={()=> handleLike(pid)}>Like</button>
        </div>
    )
})

export default LikeButton
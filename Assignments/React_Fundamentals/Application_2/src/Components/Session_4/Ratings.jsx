import { useState } from "react"

function Ratings() {
    const [rating, setRating] = useState(0)
    const ratings = [1,2,3,4,5]
    return (
        <div className="bg-olive-100 inline-block border-2 p-3 w-50">
            <div className="font-bold text-sm mb-2 text-center">Rate your food</div>
            <div className="flex justify-between px-2">
                {ratings.map((i)=>(
                    <button key={i} className="text-3xl hover:scale-110 transition-transform"
                        className={rating >= i ? "text-amber-500" : "text-zinc-400"}
                        onClick={()=> setRating(i)}
                    >★</button>
                ))}
            </div>
            <div className="text-center text-xs font-medium mt-2 text-zinc-600">
                Rating: {rating} / 5
            </div>
        </div>

    )
}

export default Ratings
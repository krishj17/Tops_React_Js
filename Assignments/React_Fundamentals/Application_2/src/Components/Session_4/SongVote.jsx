import { useState } from "react"

function SongVote() {
    const [vote, setVote] = useState(0)
    return (
        <div className="bg-olive-100 inline-block border-2 p-2 w-50">
            <div className="h-30 bg-olive-400 flex items-center justify-center text-white text-xs font-medium">
                Song Image
            </div>
            <div>
                <div className="truncate font-medium">Blinding Lights</div>
                <div className="text-zinc-600 text-sm">The Weeknd</div>
                <div className="mt-2 flex justify-between items-center">
                    <span className="font-bold">Votes: {vote}</span>
                    <span>
                        <button className="bg-olive-400 px-3 text-xl rounded-2xl font-mono mr-1"
                            onClick={()=> setVote(vote+1)}
                        >+</button>
                        <button className="bg-olive-400 px-3 text-xl rounded-2xl font-mono"
                            onClick={()=> vote>0 && setVote(vote-1)}
                        >-</button>
                    </span>
                </div>
            </div>
        </div>

    )
}

export default SongVote
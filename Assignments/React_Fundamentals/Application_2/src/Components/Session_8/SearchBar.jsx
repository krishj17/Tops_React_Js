import { useEffect, useRef } from "react"

function SearchBar() {
    const inputRef = useRef(null);
    
    useEffect(()=>{
        inputRef.current.focus();
    }, [])
    
    return (
        <div className="w-max">
            <h2 className="text-xl font-bold text-center">Spotify</h2>
            <div className="flex flex-col">
                <input type="text" placeholder="Song Name..." ref={inputRef}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >Submit</button>
            </div>
        </div>

    )
}

export default SearchBar
import { useState } from "react"

function Fruites() {
    const [fruits, setFruits] = useState(["apple", "banana"]);
    const [fruitName, setFruitName] = useState("");
    const [fruiteEditId, setFruitEditId] = useState(null);

    return (
        <div className="bg-white p-2 rounded-lg shadow-md w-full max-w-md">
            <h1 className="text-xl font-bold text-gray-800 mb-4">My Fruites List</h1>
            
            <div className="flex gap-2 mb-6">
                <input type="text" placeholder="Enter fruit name..." 
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    onChange={(e)=> setFruitName(e.target.value) } value={fruitName}
                />
                {
                    fruiteEditId == null
                    ? 
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md text-sm transition"
                            onClick={()=>{
                                setFruits([fruitName, ...fruits]); // add new item.
                                setFruitName("") // clear value in input as well.
                            }}
                        > Add </button>
                    :
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md text-sm transition"
                            onClick={()=>{
                                fruits.splice(fruiteEditId, 1); // remove old item.
                                setFruits([fruitName, ...fruits]); // add new item.
                                setFruitName("") // clear value in input as well.
                                setFruitEditId(null) // clear editId.
                            }}
                        > Update </button>
                }
            </div>
            
            <ul className="space-y-2">
                {
                    fruits.map((fruite, idx)=>(
                        <li key={idx} className="flex justify-between items-center bg-gray-50 p-3 rounded-md border border-gray-200">
                            <span className="text-gray-700 text-sm">{fruite}</span>
                            <div>
                                <button className="text-cyan-500 hover:text-cyan-700 text-sm font-medium transition mr-5"
                                    onClick={()=> {
                                        setFruitName(fruite); 
                                        setFruitEditId(idx); // set temperary editId.
                                    }}
                                > Edit </button>
                                <button className="text-red-500 hover:text-red-700 text-sm font-medium transition"
                                    onClick={()=> {
                                        fruits.splice(idx, 1);
                                        setFruits([...fruits]);
                                    }}
                                > Delete </button>
                            </div>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}


export default Fruites
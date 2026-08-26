import { addDoc, collection, getDocs } from "firebase/firestore";
import { useEffect, useState } from "react"
import { db } from "../firebase";

function Restaurant() {
    const [items, setItems] = useState([]);
    const [item, setItem] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    const itemRef = collection(db, "restaurants");

    useEffect(()=>{
        async function fetchData(){
            setLoading(true);
            const snapshot = await getDocs(itemRef);
            setItems( snapshot.docs.map((doc)=> ({id:doc.id, ...doc.data()})) );
            setLoading(false);
        }
        fetchData();
    }, [])

    async function handleAddItem(){
        try {
            setLoading(true);
            await addDoc(itemRef, item);
        } catch (error) {
            console.log(error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const filteredItems = items.filter((item) =>
        item.cuisine.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            {
                error && <div className="text-red-500">{error}</div>
            }
            {
                loading && <div>Loading...</div>
            }
            <div>
                <h3>Add Item</h3>
                <input type="text" className="bg-white mx-2" placeholder="name"
                    onChange={(e)=> setItem({...item, name:e.target.value})} 
                />
                <input type="text" className="bg-white mx-2" placeholder="cuisine" 
                    onChange={(e)=> setItem({...item, cuisine:e.target.value})} 
                />
                <button className="border-2" 
                    onClick={()=> handleAddItem()}
                >Add</button>
            </div>
            <div>
                <h3>All Items</h3>
                <input type="text" placeholder="filter" onChange={(e)=> setSearch(e.target.value)} />
                <table className="bg-amber-200 border">
                    <thead>
                        <tr>
                            <td className="border p-1">Name</td>
                            <td className="border p-1">Cuisine</td>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            filteredItems &&
                            filteredItems.map((item)=>(
                                <tr key={item.id}>
                                    <td className="border p-1">{item.name}</td>
                                    <td className="border p-1">{item.cuisine}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Restaurant
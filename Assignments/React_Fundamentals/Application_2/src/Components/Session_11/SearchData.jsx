import axios from "axios";
import { useEffect, useState } from "react";

function SearchData() {
    const [restaurantName, setRestaurantName] = useState("");
    const [restaurants, setRestaurants] = useState([]);
    
    useEffect(()=>{
        axios.get("/api/api/Restaurant")
        .then((response)=> {
            console.log(response);
            setRestaurants(response.data);
        })
        .catch((error)=> {
            console.log(error);
        })
    }, []);

    return (
        <div>
            <h1 className="text-2xl">Search Restaurent</h1>
            <div className="w-max">
                <div className="flex flex-col">
                    <input type="text" placeholder="Search..."
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none" 
                        onChange={(e)=> setRestaurantName(e.target.value)}
                        value={restaurantName}
                    />
                </div>
            </div>
            <ul>
                {
                    restaurants.map((item, idx) => (
                        item.restaurantName.includes(restaurantName) 
                        ?
                            <li key={idx}>{item.restaurantName}</li>
                        :
                            ""
                    ))
                }
            </ul>
        </div>
    )
}

export default SearchData
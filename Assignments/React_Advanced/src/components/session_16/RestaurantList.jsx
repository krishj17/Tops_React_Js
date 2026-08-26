import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchRestaurants } from "./restaurantSlice";

function RestaurantList() {
    const { data, loading, error } = useSelector((state)=> state.restaurant);
    const dispatch = useDispatch();
    const [city, setCity] = useState("");

    useEffect(()=>{
        dispatch(fetchRestaurants());
    }, [dispatch])

    return (
        <div>
            {
                loading && <div>Loading data...</div>
            }
            {
                error && <div className="text-red-500">{error}</div>
            }
            <div>
                <h3>All Restaurants</h3>
                <div>
                    <input type="text" placeholder="filter by city" className="bg-white" 
                        onChange={(e)=> setCity(e.target.value)} value={city}
                    />
                    <button className="border"
                        onClick={()=> dispatch(fetchRestaurants(city))}
                    >Filter</button>
                </div>
                <ul>
                    {
                        data && data.slice(0,5).map((item)=> (
                            <li key={item.restaurantID}>{item.restaurantName} - {item.address}</li>
                        ))
                    }
                </ul>
            </div>
        </div>
    )
}

export default RestaurantList
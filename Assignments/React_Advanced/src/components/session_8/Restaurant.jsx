import { useReducer } from "react";
import RestaurantCard from "./RestaurantCard";
import { FavoritesContext } from "./Common";

function Restaurant() {
    // Restaurant Favorite Feature
    const restaurants = ["spice and sugar", "donald mc", "hut pizza", "fire on wok"];
    const user = {name: "kris", email:"kris@gmail.com"};
     
    function favoriteReducer(state, action){
        switch (action.type) {
            case "add":
                return [...state, action.payload]
            case "remove":
                return state.filter((restaurant)=> restaurant!==action.payload)
            default:
                state;
        }
    }
    const [state, dispatch] = useReducer(favoriteReducer, [])

    return (
        <div>
            <FavoritesContext.Provider value={{favorites: state, dispatch}}>
                <p>You: {user.name}</p>
                {
                    restaurants.map((restaurant, idx)=> (
                        <RestaurantCard key={idx} name={restaurant} />
                    ))
                }
            </FavoritesContext.Provider>

        </div>
    )
}

export default Restaurant
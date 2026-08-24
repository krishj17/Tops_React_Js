import { useContext } from "react"
import { FavoritesContext } from "./Common"

function RestaurantCard({name}) {
    const {favorites, dispatch} = useContext(FavoritesContext);
    return (
        <div>
            <h3>{name}</h3>
            <button
                onClick={()=> {
                    favorites.includes(name) ? dispatch({type: "remove", payload:name}) : dispatch({type: "add", payload:name})
                }}
            >{favorites.includes(name) ? '❤️' : '🤍'}</button>
        </div>
    )
}

export default RestaurantCard
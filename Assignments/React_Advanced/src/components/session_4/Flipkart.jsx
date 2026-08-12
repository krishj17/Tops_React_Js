import { useReducer } from "react"

function quantityReducer(quantity, action){
    switch (action.type) {
        case "Increment":
            return quantity + 1;
        case "Decrement":
            return quantity - 1;
        default:
            break;
    }
}

function Flipkart() {
    const [quantity, dispatch] = useReducer(quantityReducer, 1)
    return (
        <div>
            <h4>Tooth Paste</h4>
            <b>$30</b>
            <div>
                <p>Qty: {quantity}</p>
                <div>
                    <button className="border-2 m-1 p-2" onClick={()=> dispatch({type: "Increment"})}>+</button>
                    <button className="border-2 m-1 p-2" onClick={()=> dispatch({type: "Decrement"})}
                        disabled={quantity <= 1 ? true : false}    
                    >-</button>
                </div>
            </div>
            
        </div>
    )
}

export default Flipkart
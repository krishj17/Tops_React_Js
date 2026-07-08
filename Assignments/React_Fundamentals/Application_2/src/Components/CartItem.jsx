import { useState } from "react"

function CartItem() {
    const [quantity, setQuantity] = useState(0)
    return (
        <div className="bg-olive-100 inline-block border-2 p-2 w-50">
            <div className="h-30 bg-olive-400">
                Some image
            </div>
            <div>
                <div className="truncate font-medium">Tooth Brush, electric 20 hour battery backup.</div>
                <div className="font-bold text-xl">$20 <strike>($30)</strike></div>
                <div className="mt-2 flex justify-between">
                    <span className="font-bold">Qty: {quantity}</span>
                    <span>
                        <button className="bg-olive-400 px-3 text-xl rounded-2xl font-mono mr-1"
                            onClick={()=> setQuantity(quantity+1)}
                        >+</button>
                        <button className="bg-olive-400 px-3 text-xl rounded-2xl font-mono disabled:bg-olive-100"
                            disabled={quantity==0}
                            onClick={()=> setQuantity(quantity-1)}
                        >-</button>
                    </span>
                </div>
            </div>
        </div>
    )
}

export default CartItem
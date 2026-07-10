
function CartSummary({items}) {
    return (
        <div className="w-max">
            <h2 className="text-xl text-center">Your Items</h2>
            <ul className="list-inside list-disc">
                {items.map((item, idx)=>(
                    <li key={idx}>
                        {item.name} - {item.price}
                    </li>
                ))}
            </ul>
            {items.length>3
                ? 
                    <button className="bg-amber-400 hover:bg-amber-200 px-6 py-3">Checkout</button>
                :
                    null
            }
        </div>
    )
}

export default CartSummary
export function generateOrderId(){
    return Math.floor(Math.random()*100000000)
}


export function formatPrice(price){
    return `₹${price}.00`
}

export default function getDiscountedPrice(price, discount){
    return price - (price * discount / 100)
}



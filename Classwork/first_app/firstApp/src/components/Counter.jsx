import { useState } from "react";


export default function Counter() {
    const [count, setCount] = useState(0) 
    const Incre = ()=> setCount(count + 1)
    const Decre = ()=> setCount(count - 1)
    return (
        <>
            <button onClick={Incre}>+</button> {count} <button onClick={Decre}>-</button>
        </>
    );
}

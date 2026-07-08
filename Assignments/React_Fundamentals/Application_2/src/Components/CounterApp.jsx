import { useState } from "react"

function CounterApp() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <fieldset>
                <legend>Counter App</legend>
                <div>
                    <button className="btn btn-blue" onClick={()=> setCount(count+1)}>+</button>
                    <p>{count}</p>
                    <button onClick={()=> setCount(count-1)}>-</button>
                </div>
            </fieldset>
        </div>
    )
}

export default CounterApp
import { useReducer } from "react"

function counterReducer(state, action) {
    switch (action.type) {
      case "INCREMENT":
        return { count: state.count + 1 };
      case "DECREMENT":
        return { count: state.count - 1 };
      case "RESET":
        return { count: 0 };
      default:
        return state;
    }
  }

function PlaylistCounter() {
    const [state, dispatch] = useReducer(counterReducer, {count: 0})
    return (
        <div>
            <p>Count: {state.count}</p>
            <button className="border-2 m-1 p-2" onClick={()=> dispatch({type: "INCREMENT"})}>+</button>
            <button className="border-2 m-1 p-2" onClick={()=> dispatch({type: "DECREMENT"})}
                disabled={state.count <= 0 ? true : false}    
            >-</button>
            <button className="border-2 m-1 p-2" onClick={()=> dispatch({type: "RESET"})}>Reset</button>
        </div>
    )
}

export default PlaylistCounter
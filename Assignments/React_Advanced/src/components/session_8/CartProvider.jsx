import { useReducer, useMemo } from "react";
import { CartContext, cartReducer, initialCartState } from "./CartContext";

export function CartProvider({ children }) {
    const [state, dispatch] = useReducer(cartReducer, initialCartState);

    // Memoize the value to prevent unnecessary re-renders in consumer components
    const contextValue = useMemo(() => {
        return { state, dispatch };
    }, [state]);

    return (
        <CartContext.Provider value={contextValue}>
            {children}
        </CartContext.Provider>
    );
}

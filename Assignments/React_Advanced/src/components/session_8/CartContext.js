import { createContext, useContext } from "react";

// 1. Create the raw context
export const CartContext = createContext(null);

// 2. Define the initial state structure
export const initialCartState = {
    items: [], // Array of objects: { id, name, price, quantity }
    totalAmount: 0
};

// 3. Define the reducer logic
export function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const existingItemIndex = state.items.findIndex(item => item.id === action.payload.id);
            let updatedItems = [...state.items];
            
            if (existingItemIndex > -1) {
                // Item exists, update quantity
                const existingItem = state.items[existingItemIndex];
                updatedItems[existingItemIndex] = {
                    ...existingItem,
                    quantity: existingItem.quantity + 1
                };
            } else {
                // New item, add to array with quantity 1
                updatedItems.push({ ...action.payload, quantity: 1 });
            }

            const updatedTotalAmount = state.totalAmount + action.payload.price;
            return { items: updatedItems, totalAmount: updatedTotalAmount };
        }

        case "REMOVE_ITEM": {
            const existingItemIndex = state.items.findIndex(item => item.id === action.payload);
            if (existingItemIndex === -1) return state;

            const existingItem = state.items[existingItemIndex];
            let updatedItems = [...state.items];
            
            if (existingItem.quantity === 1) {
                // Remove item completely from cart
                updatedItems = state.items.filter(item => item.id !== action.payload);
            } else {
                // Decrease quantity by 1
                updatedItems[existingItemIndex] = {
                    ...existingItem,
                    quantity: existingItem.quantity - 1
                };
            }

            const updatedTotalAmount = Math.max(0, state.totalAmount - existingItem.price);
            return { items: updatedItems, totalAmount: updatedTotalAmount };
        }

        case "CLEAR_CART":
            return initialCartState;

        default:
            return state;
    }
}

// 4. Create the custom hook for clean consumption
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}

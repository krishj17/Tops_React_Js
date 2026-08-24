import { useMemo, useReducer } from "react"
import { ThemeContext } from "./ThemeContext";

function themeReducer(state, action){
    console.log("in themeReducer")
    switch (action.type) {
        case 'toggleTheme':
            return { theme: state.theme=='light' ? 'dark' : 'light' } // this is the new state value.           
        default:
            state;
    }
}

export function ThemeProvider({ children }) {
    
    const [state, dispatch] = useReducer(themeReducer, {theme: 'light'})
    
    const ThemeValue = useMemo(()=> {
        return {state, dispatch}
    }, [state])

    return (
        <ThemeContext.Provider value={ThemeValue}>
            {children}
        </ThemeContext.Provider>
    )
}
import { createContext } from "react"

export const userContext = createContext({username: "guest", loggedIn: false})

export const NotificationContext = createContext();
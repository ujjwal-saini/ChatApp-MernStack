const API = import.meta.env.VITE_API_URL;
import { useState } from "react";
import { createContext, useContext } from "react";


export const ChatContext = createContext();


const ChatProvider = ({ children }) => {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "light"
    );


    const toggleTheme = () => {
        setTheme(prev => {
            const newTheme = prev === "dark" ? "light" : "dark";
            localStorage.setItem("theme", newTheme); 
            return newTheme;
        });
    };

    return (
        <ChatContext.Provider value={{
            API,
            theme,
            toggleTheme
        }} >
            {children}
        </ChatContext.Provider>
    )

}
export default ChatProvider



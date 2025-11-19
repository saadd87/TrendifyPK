// src/context/HeaderContext.jsx
import { createContext, useState } from "react";

export const HeaderContext = createContext();

export const HeaderProvider = ({ children }) => {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <HeaderContext.Provider value={{ searchTerm, setSearchTerm }}>
            {children}
        </HeaderContext.Provider>
    );
};

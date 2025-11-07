import { createContext, useContext, useState, useEffect } from "react";

export const AppContext = createContext({
    user: null,
    setUser: () => {},
    token: null,
    setToken: () => {},
});

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const [token, setToken] = useState(() => localStorage.getItem("authToken") || null);

    useEffect(() => {
        if (token) localStorage.setItem("authToken", token);
        else localStorage.removeItem("authToken");
    }, [token]);

    useEffect(() => {
        if (user) localStorage.setItem("user", JSON.stringify(user));
        else localStorage.removeItem("user");
    }, [user]);

    return (
        <AppContext.Provider value={{ user, setUser, token, setToken }}>
            {children}
        </AppContext.Provider>
    );
};

export const useStateContext = () => useContext(AppContext);

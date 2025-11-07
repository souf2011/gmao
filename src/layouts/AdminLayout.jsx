import React, { useEffect, useState } from "react";
import AdminSidebare from "../components/Admin/Sidebare";
import { Outlet, Navigate } from "react-router-dom";
import "../styles/admin.css";
import { useStateContext } from "../context/AppContext";

function AdminLayout() {
    const { user: contextUser, token: contextToken, setUser, setToken } = useStateContext();

    const [isLoading, setIsLoading] = useState(true);
    const [currentUser, setCurrentUser] = useState(null);
    const [currentToken, setCurrentToken] = useState(null);

    useEffect(() => {
        // First priority: check context
        if (contextUser && contextToken) {
            setCurrentUser(contextUser);
            setCurrentToken(contextToken);
            setIsLoading(false);
            return;
        }

        // Second: fallback to localStorage
        const storedUser = localStorage.getItem("user");
        const storedToken = localStorage.getItem("authToken");

        if (storedUser && storedToken) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setCurrentUser(parsedUser);
                setUser(parsedUser);
                setCurrentToken(storedToken);
                setToken(storedToken);
            } catch (e) {
                console.error("Error parsing stored user:", e);
            }
        }

        setIsLoading(false);
    }, [contextUser, contextToken, setUser, setToken]);

    console.log("🟢 AdminLayout User:", currentUser);
    console.log("🟢 AdminLayout Token:", currentToken);

    if (isLoading) {
        return <div>Chargement...</div>;
    }

    if (!currentUser || !currentToken) {
        console.warn("🔴 Redirecting to /login — no token or user found");
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="Layout">
            <AdminSidebare />
            <main className="main_content">
                <Outlet />
            </main>
        </div>
    );
}

export default AdminLayout;

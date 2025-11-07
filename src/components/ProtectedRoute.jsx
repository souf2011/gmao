import React from "react";
import { Navigate } from "react-router-dom";
import { useStateContext } from "../context/AppContext";

const ProtectedRoute = ({ children }) => {
    const { token } = useStateContext();

    // If there's no token, redirect to login
    if (!token) {
        return <Navigate to="/login" />;
    }

    // Otherwise, allow access
    return children;
};

export default ProtectedRoute;

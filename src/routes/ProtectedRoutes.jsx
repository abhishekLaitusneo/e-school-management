import React from "react";
import { Navigate, Outlet } from "react-router-dom";


const ProtectedRoute = () => {
    const token = localStorage.getItem('token')

    if (!token) {
        // 🚀 If not logged in, redirect to login
        return <Navigate to="/" />;
    }

    return <Outlet />;
};

export default ProtectedRoute;

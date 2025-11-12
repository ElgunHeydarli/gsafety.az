// ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { Loader } from "../ui/Loader";
import { useAuth } from "../hooks/useAuth";

interface Props {
    children: React.ReactNode;
}

const ProtectedRoute: React.FC<Props> = ({ children }) => {
    const { isAuth, loading } = useAuth();

    if (loading) return <Loader />

    if (!isAuth) {
        return <Navigate to="/sign-in" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;

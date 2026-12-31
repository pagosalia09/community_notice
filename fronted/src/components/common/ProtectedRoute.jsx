
import React from "react";
import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import Loader from "./Loader";

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading, isAuthenticated } = useAuth();

  // Check Authentication Loading
  if (loading) {
    return <Loader message="Please wait..." />;
  }

  // Check Login
  if (!isAuthenticated) {
    return (
      <Navigate
        to={allowedRole === "admin" ? "/admin-login" : "/login"}
        replace
      />
    );
  }

  // Check User Role
  if (allowedRole && user?.role?.toLowerCase() !== allowedRole) {
    return (
      <Navigate
        to={
          user?.role?.toLowerCase() === "admin"
            ? "/admin/dashboard"
            : "/user/dashboard"
        }
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;

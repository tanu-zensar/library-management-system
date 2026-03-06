import React, { JSX } from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

export interface Props {
  children: JSX.Element;
  role?: "admin" | "user";
}

const ProtectedRoute: React.FC<Props> = ({ children, role }) => {
  useSelector((state: RootState) => console.log("state--", state));
  const { isAuthenticated, role: userRole } = useSelector(
    (state: RootState) => state.auth,
  );

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (role && userRole !== role) return <Navigate to="/books" replace />;

  return children;
};

export default ProtectedRoute;

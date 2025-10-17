import { UseAuth } from "./context/AuthContext";
import { Outlet, Navigate } from "react-router-dom";

function ProtectedRoute() {
  const { isAuthenticated, loading } = UseAuth();
  console.log(loading, isAuthenticated);

  if(loading) return <div>Loading...</div>;


  if (!isAuthenticated && !loading) return <Navigate to="/login" replace />;

  return <Outlet />;
}

export default ProtectedRoute;

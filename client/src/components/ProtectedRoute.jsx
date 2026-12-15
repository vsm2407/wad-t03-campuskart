// F3 · Orders · Week 11 · guards a page.
// Guests go to /login. If role="ADMIN" is given, shoppers see "This page is for the store admin".
// Use it in App.jsx:  <Route path="admin" element={<ProtectedRoute role="ADMIN"><AdminLayout /></ProtectedRoute>}>
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute(props) {
  const { user } = useAuth();

  // TODO: no user -> return <Navigate to="/login" />
  // TODO: props.role and user.role !== props.role -> a friendly "This page is for the store admin" message
  return props.children;
}

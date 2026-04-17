import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../Context/User.context";

export default function PublicRoute({ children }) {
  const { user } = useContext(UserContext);

  if (user) {
    return <Navigate to="/" replace />;
  }

  return children;
}

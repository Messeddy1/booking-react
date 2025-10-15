import { useApi } from "../context/UseApi";
import Login from "../pages/Login";

const ProtectedRoute = ({ children }) => {
  const { token } = useApi();
  return token ? children : <Login />;
};
export default ProtectedRoute;

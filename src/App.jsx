import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Appointements from "./pages/Appointements";
import SidebarDashboard from "./components/SidebarDashboard";
import Services from "./pages/Services";
import CreateUser from "./pages/CreateUser";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { useEffect, useState } from "react";
import { useApi } from "./context/UseApi";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import WorkDays from "./pages/WorkDays";

export default function App() {
  const { token, getAll } = useApi();

  const [user, setUser] = useState(null);
  useEffect(() => {
    const fetch = async () => {
      const resp = await getAll("user", token);
      if (resp) {
        setUser(resp);
        console.log(resp);
        
      }
    };
    fetch();
  }, []);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Appointements />} />
          <Route
            path="/login"
            element={token ? <Navigate to="/dashboard" /> : <Login />}
          />
          {/* Layout Route */}

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <SidebarDashboard />
              </ProtectedRoute>
            }
          >
            {/* Nested routes */}
            <Route index element={<Dashboard />} />
            <Route
              path="services"
              element={
                user?.role == "admin" ? (
                  <Services />
                ) : (
                  <Navigate to="/dashboard" />
                )
              }
            />

            <Route
              path="add-user"
              element={
                user?.role == "admin" ? (
                  <CreateUser />
                ) : (
                  <Navigate to="/dashboard" />
                )
              }
            />

            <Route path="profile" element={<Profile />} />
            <Route path="schedule" element={<WorkDays />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

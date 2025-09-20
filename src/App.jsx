import { BrowserRouter, Route, Routes } from "react-router-dom";
import Appointements from "./Pages/Appointements";
import Dashboard from "./Pages/Dashboard";
import SidebarDashboard from "./components/SidebarDashboard";
import Services from "./Pages/Services";
import Profile from "./Pages/Profile";
import CreateUser from "./Pages/CreateUser";
import WorkDays from "./Pages/WorkDays";

export default function App() {
  return (
    <>
      {/* <Appointements /> */}
      {/* <Dashboard /> */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Appointements />} />
          {/* Layout Route */}
          <Route path="/dashboard" element={<SidebarDashboard />}>
            {/* Nested routes */}
            <Route index element={<Dashboard />} />
            <Route path="services" element={<Services />} />
            <Route path="profile" element={<Profile />} />
            <Route path="add-user" element={<CreateUser />} />
            <Route path="schedule" element={<WorkDays />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

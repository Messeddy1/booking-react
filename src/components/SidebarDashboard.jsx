import { useEffect, useState } from "react";
import {
  FiUser,
  FiBriefcase,
  FiClock,
  FiCalendar,
  FiUserPlus,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronRight,
} from "react-icons/fi";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useApi } from "../context/UseApi";

export default function SidebarDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { Logout, token, setToken, getAll } = useApi();
  const [user, setUser] = useState(null);
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };
  const navigate = useNavigate();
  useEffect(() => {
    const fetch = async () => {
      if (token) {
        const resp = await getAll("user", token);
        if (resp) {
          setUser(resp);
        }
      } else {
        navigate("/login");
      }
    };
    fetch();
  }, []);
  const navigationItems = [
    // {
    //   name: "Profile",
    //   icon: FiUser,
    //   to: "profile",
    //   description: "Manage your account",
    // },
    {
      name: "Booked Appointments",
      icon: FiCalendar,
      to: ".",
      end: true,
      description: "View appointments",
      is_admin: false,
    },
    {
      name: "Hours of Work",
      icon: FiClock,
      to: "schedule",
      description: "Set your availability",
      is_admin: false,
    },
    {
      name: "Services",
      icon: FiBriefcase,
      to: "services",
      description: "View available services",
      is_admin: true,
    },
    {
      name: "Create User",
      icon: FiUserPlus,
      to: "add-user",
      description: "Add new team member",
      is_admin: true,
    },
  ];
  const handleClick = async (e) => {
    e.preventDefault();
    try {
      if (!token) {
        navigate("/login");
      }
      const resp = await Logout("logout", token);
      if (resp) {
        alert(resp.message);
        navigate("/");
        setToken(null);
        localStorage.removeItem("token");
      }
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-80 bg-white/90 backdrop-blur-xl border-r border-slate-200/60 shadow-xl transform transition-all duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          lg:translate-x-0 lg:static lg:w-20 group hover:lg:w-80`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <div className="lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300">
                <h1 className="text-slate-900 text-xl font-bold">Acme Co</h1>
                <p className="text-slate-500 text-sm">Dashboard</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-slate-100 lg:hidden"
            >
              <FiX size={20} className="text-slate-600" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigationItems
              .filter((item) => {
                if (item.is_admin && user?.role !== "admin") return false;
                return true;
              })
              .map((item) => {
                const IconComponent = item.icon;
                return (
                  <NavLink
                    key={item.name}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `w-full flex items-center gap-4 rounded-xl px-3 py-2 text-left transition-all duration-200 
            ${
              isActive
                ? "bg-blue-100 text-blue-600 font-semibold"
                : "text-slate-700 hover:bg-gradient-to-r hover:bg-blue-100 hover:shadow-sm"
            }`
                    }
                  >
                    <div
                      className={({ isActive }) =>
                        `flex-shrink-0 p-2 rounded-lg transition-all duration-200 
              ${
                isActive
                  ? "bg-blue-200 text-blue-600"
                  : "bg-slate-100 group-hover:bg-blue-100 group-hover:text-blue-600"
              }`
                      }
                    >
                      <IconComponent size={20} />
                    </div>
                    <div className="lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300 flex-1 min-w-0">
                      <div className="truncate">{item.name}</div>
                      <div className="text-sm text-slate-500 truncate">
                        {item.description}
                      </div>
                    </div>
                    <FiChevronRight
                      size={16}
                      className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity lg:opacity-0 lg:group-hover:opacity-100"
                    />
                  </NavLink>
                );
              })}
          </nav>

          {/* User */}
          <NavLink
            className="flex p-2 border-t border-slate-200"
            to={"profile"}
          >
            <div className="flex-1 flex px-2 py-2 items-center gap-3 rounded-xl hover:bg-slate-100 cursor-pointer lg:justify-center group-hover:lg:justify-start">
              <div className="w-10 h-10  bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white uppercase font-semibold text-sm">
                  {" "}
                  {user?.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <div className="lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-300 flex-1 min-w-0">
                <div className="font-semibold text-slate-900 text-sm truncate">
                  {user?.name}
                </div>
                <div className="text-xs text-slate-500 truncate">
                  {user?.email}
                </div>
              </div>
            </div>
          </NavLink>

          {/* Logout */}
          <form onSubmit={handleClick} className="flex p-2 ">
            <button
              type="submit"
              className="flex-1 w-full flex items-center gap-4 rounded-xl px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 transition-all duration-200 active:scale-[0.98] lg:justify-center group-hover:lg:justify-start"
            >
              <FiLogOut size={20} />
              <span className="lg:opacity-0  py-1 lg:group-hover:opacity-100 transition-all duration-300 font-medium">
                Logout
              </span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between bg-white/80 backdrop-blur-sm p-4 border-b border-slate-200/60 shadow-sm lg:hidden">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Dashboard</h2>
            <p className="text-sm text-slate-500">Welcome back!</p>
          </div>
          <button
            onClick={toggleSidebar}
            className="p-3 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 active:scale-95"
          >
            <FiMenu className="text-slate-600" />
          </button>
        </header>
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

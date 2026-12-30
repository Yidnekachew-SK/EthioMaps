import { createBrowserRouter, RouterProvider, Outlet } from "react-router";
import { useState, useEffect } from "react";

import Login from './auth/login';
import SignUp from './auth/signup';
import Dashboard from "./userPage/dashboard";
import MapDisplayPage from "./map interface/mapDisplayPage";
import AdminDashboard from "./superadmin page/adminDashboard";

const api = import.meta.env.VITE_API_URL;

const ContextProvider = function () {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }
    
    (async () => {
      try {
        const response = await fetch(`${api}/user`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        }

      } catch (err) {
        console.error("Failed to restore user", err);
      }
    })();
    
  }, [token]);

  const isLoggedIn = !!user && !!token;

  return <Outlet context={{ user, setUser, token, setToken, isLoggedIn, api }} />
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <ContextProvider />,
    children: [
      {index: true, element: <MapDisplayPage /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/dashboard", element: <Dashboard /> },
      { path: "/admin", element: <AdminDashboard /> }
    ]
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App

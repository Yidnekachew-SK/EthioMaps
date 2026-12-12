import { createBrowserRouter, RouterProvider } from "react-router";

import Login from './auth/login';
import SignUp from './auth/signup';
import Dashboard from "./userPage/dashboard";
import MapDisplayPage from "./map interface/mapDisplayPage";

const router = createBrowserRouter([
    { path: "/", element: <Login /> },
    { path: "/signup", element: <SignUp /> },
    { path: "/dashboard", element: <Dashboard /> },
    { path: "/map", element: <MapDisplayPage /> },
]);

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App

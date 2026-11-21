import { createBrowserRouter, RouterProvider } from "react-router";

import Login from './auth/login';
import SignUp from './auth/signup';
import Dashboard from "./userPage/dashboard";

const router = createBrowserRouter([
    { path: "/", element: <Login /> },
    { path: "/signup", element: <SignUp /> },
    { path: "/dashboard", element: <Dashboard /> },
]);

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App

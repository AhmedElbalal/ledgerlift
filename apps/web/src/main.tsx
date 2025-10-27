import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./styles.css";

import App from "./App";
import Protected from "./components/Protected";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            // Protected pages
            { index: true, element: <Protected><Dashboard /></Protected> },
            { path: "transactions", element: <Protected><Transactions /></Protected> },

            // Public pages
            { path: "login", element: <Login /> },
            { path: "register", element: <Register /> },
        ],
    },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
);

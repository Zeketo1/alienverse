import { createBrowserRouter } from "react-router";
import Home from "../pages/home";

export const AppRouter = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
]);
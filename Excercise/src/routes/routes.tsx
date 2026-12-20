import { createBrowserRouter } from "react-router";

import MainLayout from "../components/mainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Form from "../pages/basic/Form";
// import Todo from "../pages/Todo";
import T from "../pages/basic/T";
import DataTable from "../pages/basic/DataTable";
import Counters from "../pages/basic/Counter";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        errorElement: <div>Something went wrong!</div>,

        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "about",
                element: <About />,
            },
            {
                path: "form",
                element: <Form />,
            },
            {
                path: "todo",
                element: <T />,
            },
            {
                path: "table",
                element: <DataTable />,
            },
            {
                path: "counter",
                element: <Counters />,
            },
        ],
    },
]);
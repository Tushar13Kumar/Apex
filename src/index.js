import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Employee from "./Pages/Employee";
import App from "./App";
import EmployeeDetails from "./Pages/EmployeeDetails";
import Report from "./Pages/Report";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/employee",
    element: <Employee />,
  },
  {
    path: "/Report",
    element: <Report />,
  },
  {
    path: "/employee/:employeeId",
    element: <EmployeeDetails />,
  },
]);

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

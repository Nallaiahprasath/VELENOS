import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { ServiceDetails } from "./pages/ServiceDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { 
        index: true, 
        Component: Home 
      },
      { 
        path: "services/:serviceId", 
        Component: ServiceDetails 
      }
    ],
  },
]);

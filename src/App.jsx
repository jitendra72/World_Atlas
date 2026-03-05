

import React from "react";
import { createBrowserRouter } from "react-router-dom";
import AppLayout from "./Components/AppLayout";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Country from "./Pages/Country";
import Home from "./Pages/Home";
import ErrorPage from "./Pages/Error";
import { RouterProvider } from "react-router";
import CountryDetail from "./Components/CountryDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "country",
        element: <Country />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "country/:countryCode",
        element: <CountryDetail />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

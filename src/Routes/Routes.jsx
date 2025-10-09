import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import ErrorPage from '../Component/ErrorPage';
import Home from '../Component/Home';
import AllApps from '../Component/AllApps';


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: ()=>fetch('/home.json'),
        path: "/",
        Component: Home,
      },
      {
        
        path: "/Apps",
        Component: AllApps,
      }
    ]
  },
]);
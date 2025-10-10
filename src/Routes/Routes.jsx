import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Root/Root';
import ErrorPage from '../Component/ErrorPage';
import Home from '../Component/Home';
import AllApps from '../Component/AllApps';
import About from '../Component/About';
import Installed from '../Component/Installed';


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
      },
      {
        path: '/About/:id',
        loader: async () => {
  const res = await fetch('/all.json');
  return res.json();
},
        Component: About,
      },
      {
        path: "/Install",
        Component: Installed
      }
    ]
  },
]);
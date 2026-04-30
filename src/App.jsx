import React from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Layout from "./pages/Layout"
import About from "./pages/about"
import Blog from "./pages/blog"
import Contact from "./pages/contact"
import Home from "./pages/home"
const App = () => {
  let route = createBrowserRouter([
    {
      path:"/",
      element:<Layout/>,
      children:[
        {
          path:"/about",
          element:<About/>
        },
        {
          path:"/blog",
          element:<Blog/>
        },
        {
          path:"/contact",
          element:<Contact/>
        },
        {
          index:true,
          element:<Home/>
        }
      ]
    }
  ])
  return <RouterProvider router={route} />
}

export default App
import { createBrowserRouter, RouterProvider } from "react-router"
import RootLayout from "./layouts/RootLayout"


function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      Component: RootLayout
    }
  ])

  return (
    <RouterProvider router={router}/>
  )
}

export default App

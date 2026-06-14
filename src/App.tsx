import { createBrowserRouter, RouterProvider } from "react-router"
import MainLayout from "./layouts/MainLayout"
import HomePage from "./pages/HomePage"
import Books from "./pages/Books"


const router = createBrowserRouter([
  {path: '/', element: <HomePage />},
  {path: '/books', element: <Books />}
])

function App() {
  
  return (
    <>
    <RouterProvider router={router} />
         </>
  )
}

export default App


import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Layout from './Layout'

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/about',
          element: <About />,
          loader: () => {
            return fetch('https://jsonplaceholder.typicode.com/users')
          }
        },
        {
          path: '/contact',
          element: <Navigate to={'/'} replace />
        }
      ]
    }
  ])

  return (
    <>
      <RouterProvider router={router} />
      {/* <Navbar /> */}
    </>
  )
}

export default App

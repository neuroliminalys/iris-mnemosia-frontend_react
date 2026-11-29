import { lazy, Suspense, type LazyExoticComponent, type ReactNode } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router"
import Spinner from './components/atoms/Spinner'

const Homepage = lazy(() => import("./views/homepage"))

function Suspended(Component: LazyExoticComponent<(() => ReactNode)>) {
  return (
    <Suspense fallback={<Spinner/>}>
      {<Component/>}
    </Suspense>
  )
}

function App() {
  let router = createBrowserRouter([
    {
      path:"/",
      element: Suspended(Homepage)
    }
  ])

  return <RouterProvider router={router}/>
}

export default App

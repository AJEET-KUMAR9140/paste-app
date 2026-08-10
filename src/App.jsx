
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './component/Home'
import ViewPaste from './component/ViewPaste'
import AllPaste from './component/AllPaste'
function App() {
  const router=createBrowserRouter(
    [
      {
        path:"/",
        element:
        <div>
         <Navbar/>
         <Home/>
        </div>
      },
      {
        path:"/paste",
        element:
        <div>
          <Navbar/>
          <AllPaste/>
        </div>
      },
      {
        path:"/paste/:id",
        element:
        <div>
          <Navbar/>
          <ViewPaste/>
        </div>
      },
    ]
  )

  return (
     <div>
      <RouterProvider router={router}/>
     </div>
  )
}

export default App

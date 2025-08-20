import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter , Routes ,Route } from 'react-router-dom'
import NavBar from './component/NavBar'
import Dashboard from './Pages/Dashboard'
import BlogDetails from './Pages/BlogDetails'
import AddBlog from './Pages/AddBlog'
import UpdateBlog from './Pages/UpdateBlog'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <NavBar/>
        <Routes>
          <Route path='/' element={<Dashboard/>}></Route>
          <Route path='/:ID' element={<BlogDetails/>}></Route>
          <Route path='/create' element={<AddBlog/>}></Route>
          <Route path='/update/:ID' element={<UpdateBlog/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

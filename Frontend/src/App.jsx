import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Landing from './chatUserApp/landing'
import Login from './auth/login'
import { ToastContainer } from 'react-toastify'
import Main from './chatUserApp/main'
import Setting from './components/setting'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/js/bootstrap.min.js';
function App() {
  return (
    <div>
      <BrowserRouter>
        <ToastContainer />
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<Landing />}>
            <Route index element={<Main />} />
             <Route path=':id' element={<Main />} /> 
            <Route path='settings' element={<Setting />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
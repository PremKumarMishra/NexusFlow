import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom';
import Home from './components/Home'
import Workflow from './components/Workflow';

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home/>}></Route>
            <Route path='/workflow' element={<Workflow/>}></Route>
        </Routes>
    </BrowserRouter>
  )
}

export default App

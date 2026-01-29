import './App.css'
import { CuatroEnLinea } from './pages/cuatroEnLinea/cuatroEnLinea.jsx'
import { Home } from './pages/home/home.jsx';
import { BrowserRouter, Routes, Route, NavLink } from "react-router";


export function App(){
    return(
        
    <main>
        <nav>
            <NavLink className='navFirstItem' to='/'>Home</NavLink>
            <NavLink className='navItem' to='/cuatroEnLinea'>4enLinea</NavLink>
        </nav>

        <Routes classname="nav">
            <Route index element={<Home/>} />
            <Route path='cuatroEnLinea' element={<CuatroEnLinea/>} />
        </Routes>


    </main>
    )
 
   }
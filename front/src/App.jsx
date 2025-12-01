import { useState } from 'react'
import "leaflet/dist/leaflet.css";
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Login from './pages/login/login';
import Home from './pages/home/home';
import Produtos from './pages/produtos/produtos';
import GestaoEstoque from './pages/gestao/gestao';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/home" element={<Home/>}/>
        <Route path="/cadastro-produto" element={<Produtos/>}/>
        <Route path="/gestao-estoque" element={<GestaoEstoque/>}/>
      </Routes>
    </Router>
  )
}

export default App
import './App.css'
import supabase from "./supabase-client";
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Experience from "./Experience";
import Contact from "./Contact";
import NavBar from "./NavBar";


function App() {

  return (

    <>
      <div>
        <h1>Montserrat Martinez Camargo</h1>
      </div>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/experiences" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </>

  )
}

export default App

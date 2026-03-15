import './App.css'
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Experience from "./Experience";
import Contact from "./Contact";
import NavBar from "./NavBar";
import myImage from "./images/DSCN1883.jpg";
// import supabase from "./supabase-client";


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
      <h8>
        <img src={myImage} alt="Example" className="profilePic"/>
      </h8>

    </>

  )
}

export default App

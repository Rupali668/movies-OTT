import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Carousel from "./Component/Carousel";
import Signup from './pages/Signup.jsx';
import Favourites from './pages/Favourites.jsx';
import Login from './pages/Login.jsx';
import Movies from './pages/Movies.jsx';
import './Component/index.css';
import NavBar from "./Component/NavBar.jsx";

function App() {
  return (
    <Router>
      <NavBar />

      <Routes>
       
        <Route path="/" element={<Carousel/>} />

      
    
        <Route path="/home" element={<Carousel />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/favourites" element={<Favourites />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* <Footer/> */}
    </Router>
  );
}

export default App;

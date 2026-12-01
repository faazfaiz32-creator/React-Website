import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";

import Login from "./pages/login";
import Register from "./pages/register";



function App() {
  return (
    <BrowserRouter>
      <Navbar 
      />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Service" element={<Service />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />



        
      </Routes>

      <Footer
        logo="MyWebsite"
        description="Simple and powerful software for modern businesses."
      />
    </BrowserRouter>
  );
}

export default App;
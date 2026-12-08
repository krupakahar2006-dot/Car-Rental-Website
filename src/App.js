import './App.css';
import { Home } from './pages/Home';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PDP } from './pages/pdp';
import { Contactus } from './pages/Contactus';
import { Aboutus } from './pages/Aboutus';
import { Blog } from './pages/Blog';
import { Services } from './pages/Services';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Home Page */}
        <Route path="/" element={<Home />} />

        {/* Contact Us Page */}
        <Route path="/Contactus" element={<Contactus />} />

        {/* About us Page  */}
        <Route path="/Aboutus" element={<Aboutus />} />

        {/* Blog Page */}
        <Route path="/Blog" element={<Blog />} />

        {/* Services Page */}
        <Route path="/Services" element={<Services />} />

        {/* Product / Car Details Page (PDP) */}
        <Route path="/car-details" element={<PDP />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

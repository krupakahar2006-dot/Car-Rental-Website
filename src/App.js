import './App.css';
import { Home } from './pages/Home';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PDP } from './pages/pdp';
import { Contactus } from './pages/Contactus';
import { Aboutus } from './pages/Aboutus';
import { Blog } from './pages/Blog';
import { Services } from './pages/Services';
import { LoginPage } from './pages/LoginPage/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main Home Page */}
        <Route path="/" element={<Home />} />

        {/* Contact Us Page (both existing and alias path) */}
        <Route path="/Contactus" element={<Contactus />} />
        <Route path="/contact" element={<Contactus />} />

        {/* About us Page  */}
        <Route path="/Aboutus" element={<Aboutus />} />

        {/* Blog Page */}
        <Route path="/Blog" element={<Blog />} />
        <Route path="/blog/:id" element={<Blog />} />

        {/* Services Page */}
        <Route path="/Services" element={<Services />} />

        {/* Product / Car Details Page (PDP) */}
        <Route path="/car-details" element={<PDP />} />
        <Route path="/car-details/:id" element={<PDP />} />

        {/* Login Page */}
        <Route path="/login" element={<LoginPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

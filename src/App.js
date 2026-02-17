import logo from './logo.svg';
// import './App.css';
import NavBar from './HeaderItems/NavBar';
import Home from './mainContent/Home';
import Footer from './mainContent/Footer';

import { BrowserRouter , Route , Routes } from 'react-router-dom';
import OurServices from './mainContent/OurServicesSection';
import Testimonials from './mainContent/Testimonials';
import AboutUs from './mainContent/AboutUs';
import Contact from './mainContent/Contact';

function App() {
  return (
    <div className="App">
     <NavBar />
     {/* <Home /> */}

     <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<OurServices />} />
        <Route path='/testimonials' element={<Testimonials />} />
        <Route path='/aboutus' element={<AboutUs />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='*' element={<Home />} />
      </Routes>
     </BrowserRouter>
     <Footer />
    </div>
  );
}

export default App;

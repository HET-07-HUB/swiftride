import './App.css';
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Ride from './pages/Ride';
import About from './pages/About';
import Safety from './pages/Safety';
import Service from './pages/Service';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import Cancellation from './pages/Cancellation';
import Delivery from './pages/Delivery';
import Airport from './pages/Airport';
import Login from "./pages/Login";
import Signup from "./pages/Signup";
function App() {
  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="signup" element={<Signup />} />
        <Route path="drive" element={<Signup/>}/>
        <Route path="ride" element={<Ride />} />
        <Route path="safety" element={<Safety />} />
        <Route path="about" element={<About />}/>
        <Route path="service" element={<Service />}/>
        <Route path="terms" element={<Terms />}/>
        <Route path="privacy" element={<Privacy/>}/>
        <Route path="contact" element={<Contact/>}/>
        <Route path="cancellation" element={<Cancellation/>}/>
        <Route path="delivery" element={<Delivery/>}/>
        <Route path="airport" element={<Airport/>}/>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
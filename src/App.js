import './App.css';
import Home from './pages/Home';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Ride from './pages/Ride';
import About from './pages/About';
import Safety from './pages/Safety';
import Service from './pages/Service';
function App() {
  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="ride" element={<Ride />} />
        <Route path="safety" element={<Safety />} />
        <Route path="about" element={<About />}/>
        <Route path="service" element={<Service />}/>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
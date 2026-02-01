import react from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import Dashboard from './components/Dashboard';
import Cart from "./components/Cart";
import ProductDetails from './components/ProductDetails';
import Navbar from './components/Navnbar';
import Register from './components/Register';
import Login from './components/Login';


function App() {
  

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </>
  );
}

export default App

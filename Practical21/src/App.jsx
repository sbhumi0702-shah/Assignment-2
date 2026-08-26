import { Suspense, useState, lazy } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
const Home = lazy(()=>import("./components/Home"));
const About = lazy(()=>import("./components/About"));
const Contact = lazy(()=>import("./components/Contact"));
import Products from './components/Products'
import ProductDetails from './components/ProductDetails'

function App() {
  return (
    <>
    <Suspense fallback={<p>Loading...</p>}>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<Products />} />
          <Route
          path="/products/:id"
          element={<ProductDetails />}
        />
        </Routes>
      </main>
      <Footer />
      </Suspense>
    </>
  )
}
export default App

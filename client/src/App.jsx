
import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Banners from './components/Banners';
import Newsletter from'./components/Newsletter';
import ProductCard from './components/ProductCard'
import ProductSection from './components/ProductSection';
import Footer from './components/Footer';
import './styles/App.css';

function App() {
    return(
        <AuthProvider>
            <CartProvider>
                <div className="App">
                    <Header />
                    <Hero />
                    <Features />
                    <ProductSection title="Featured Products" subtitle="Summer Colection New Modern Design" />
                    <Banners type="mid" />
                    <ProductSection title="New Arrivals" subtitle="Modern Styles for the New Season" />
                    <Banners type="split" />
                    <Newsletter />
                    <Footer />
                </div>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
import React from 'react';
import HeaderMain from './components/layout/HeaderMain';
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <HeaderMain />
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Rest of the content will go here */}
        <div className="container mx-auto px-4 py-12">
          {/* Product Grids etc */}
        </div>
      </main>
    </div>
  );
}

export default App;

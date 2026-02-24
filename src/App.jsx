import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Ghar from './pages/Ghar';
import Sewaharu from './pages/Sewaharu';
import Portfolio from './pages/Portfolio';
import Samparka from './pages/Samparka';

const linkClasses = ({ isActive }) =>
  `w-full text-center font-medium text-lg py-3 px-14 rounded-md transition-all duration-300 ${
    isActive
      ? "bg-white text-blue-700 shadow-lg scale-105"
      : "bg-blue-600 text-white hover:bg-blue-500 hover:scale-105"
  }`;

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 min-h-screen p-4">
        <Routes>
          <Route path="/ghar" element={<Ghar />} />
          <Route path="/sewaharu" element={<Sewaharu />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/samparka" element={<Samparka />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

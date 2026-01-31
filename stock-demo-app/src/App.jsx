import React from 'react';
import { Routes, Route } from 'react-router-dom'; // เอา BrowserRouter ออก
import Home from './pages/home/home';
import Dashboard from './pages/dashboard/dashboard';

function App() {
  return (
   
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
   
  );
}

export default App;
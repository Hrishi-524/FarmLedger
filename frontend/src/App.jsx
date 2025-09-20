import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import RegisterProduce from './pages/RegisterProduce';
import TrackProduce from './pages/TrackProduce';
import Blockchain from './pages/Blockchain';
import Home from './pages/Home';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/register" element={<RegisterProduce />} />
            <Route path="/track" element={<TrackProduce />} />
            <Route path="/track/:id" element={<TrackProduce />} />
            <Route path="/blockchain" element={<Blockchain />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
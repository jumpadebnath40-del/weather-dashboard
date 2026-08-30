import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { WeatherProvider } from './context/WeatherContext';
import Header from './components/Header';
import Home from './pages/Home';
import Details from './pages/Details';
import Favorites from './pages/Favorites';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <WeatherProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-slate-900 dark:to-slate-800">
            <Header />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/details/:city" element={<Details />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </div>
        </Router>
      </WeatherProvider>
    </ThemeProvider>
  );
}

export default App;

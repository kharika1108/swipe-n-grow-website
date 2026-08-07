import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import SignUpPage from './SignUpPage';
import Footer from './Footer';
import CalculatorPage from './CalculatorPage';
import Container from "./Container";


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/calculator" element={<CalculatorPage />} />
        </Routes>
        <Container />
        <Footer />
       
      </div>
    </Router>
  

)}
export default App;
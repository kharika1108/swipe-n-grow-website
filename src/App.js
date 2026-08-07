import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import SignUpPage from './SignUpPage';

import Footer from './Footer';
import CalculatorPage from './CalculatorPage';
import Container from "./Container";


import PlansPage from './PlansPage';
import PortfolioPage from './PortfolioPage';
import EVSectorPage from './EVSectorPage';
import RealEstatePage from './RealEstatePage';
import AutomobilePage from './AutomobilePage';
import TeamPage from './TeamPage';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />

          <Route path="/calculator" element={<CalculatorPage />} />

          <Route path="/plans" element={<PlansPage />} />
          <Route path="/it-&-technology" element={<PortfolioPage />} />
          <Route path="/ev-sector" element={<EVSectorPage />} />
          <Route path="/real-estate" element={<RealEstatePage />} />
          <Route path="/automobile" element={<AutomobilePage />} />
          <Route path="/team" element={<TeamPage />} />

        </Routes>
        
       
      </div>
    </Router>
  

)}
export default App;
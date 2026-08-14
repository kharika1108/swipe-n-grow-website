import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './HomePage';
import LoginPage from './LoginPage';
import OtpPage from './OtpPage';
import SignUpPage from './SignUpPage';

import CalculatorPage from './CalculatorPage';


import PlansPage from './PlansPage';
import PortfolioPage from './PortfolioPage';
import EVSectorPage from './EVSectorPage';
import RealEstatePage from './RealEstatePage';
import AutomobilePage from './AutomobilePage';
import TeamPage from './TeamPage';
import ContactUsPage from './ContactUsPage';
import FaqPage from './FaqPage';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/otp" element={<OtpPage />} />
          <Route path="/signup" element={<SignUpPage />} />

          <Route path="/calculator" element={<CalculatorPage />} />

          <Route path="/plans" element={<PlansPage />} />
          <Route path="/it-&-technology" element={<PortfolioPage />} />
          <Route path="/ev-sector" element={<EVSectorPage />} />
          <Route path="/real-estate" element={<RealEstatePage />} />
          <Route path="/automobile" element={<AutomobilePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/faq" element={<FaqPage />} />
        </Routes>


      </div>
    </Router>


  )
}
export default App;
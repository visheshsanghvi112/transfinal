import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './site/Home';
import AboutUs from './site/AboutUs';
import Blog from './site/Blog';
import ContactUs from './site/ContactUs';
import Team from './site/Team';
import WhatWeDo from './site/WhatWeDo';
import SolutionPage from './site/SolutionPage';
import Technology from './site/Technology';
import Ecosystem from './site/Ecosystem';
import StaffAugmentation from './site/StaffAugmentation';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/about-us/what-we-do" element={<WhatWeDo />} />
          <Route path="/about-us/team" element={<Team />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact-us" element={<ContactUs />} />
          
          {/* Custom Ecosystem capabilities pages */}
          <Route path="/solutions/technology" element={<Technology />} />
          <Route path="/solutions/ecosystem" element={<Ecosystem />} />
          <Route path="/solutions/staff-augmentation" element={<StaffAugmentation />} />
          
          {/* Fallback Dynamic Solution Details page */}
          <Route path="/solutions/:slug" element={<SolutionPage />} />
          <Route path="/what-we-do/:slug" element={<SolutionPage />} />
          
          {/* Catch-all redirection */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}


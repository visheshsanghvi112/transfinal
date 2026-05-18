import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { MergerAcquisition } from './pages/what-we-do/MergerAcquisition';
import { GrowthAdvisory } from './pages/what-we-do/GrowthAdvisory';
import { GCC } from './pages/what-we-do/GCC';
import { Fundraising } from './pages/what-we-do/Fundraising';
import { Technology } from './pages/technology-ecosystem/Technology';
import { Ecosystem } from './pages/technology-ecosystem/Ecosystem';
import { StaffAugmentation } from './pages/technology-ecosystem/StaffAugmentation';
import { OurTeam } from './pages/about-us/OurTeam';
import { AboutUs } from './pages/about-us/AboutUs';
import { WhatWeDo } from './pages/about-us/WhatWeDo';
import { Blog } from './pages/Blog';
import { ContactUs } from './pages/ContactUs';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/what-we-do/merger-acquisition" element={<MergerAcquisition />} />
          <Route path="/what-we-do/growth-advisory" element={<GrowthAdvisory />} />
          <Route path="/what-we-do/gcc" element={<GCC />} />
          <Route path="/what-we-do/fundraising" element={<Fundraising />} />
          <Route path="/technology-ecosystem/technology" element={<Technology />} />
          <Route path="/technology-ecosystem/ecosystem" element={<Ecosystem />} />
          <Route path="/technology-ecosystem/staff-augmentation" element={<StaffAugmentation />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/about-us/what-we-do" element={<WhatWeDo />} />
          <Route path="/about-us/team" element={<OurTeam />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}


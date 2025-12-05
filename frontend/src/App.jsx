import Navbar from './components/Navbar';
import Home from './components/sections/Home';
import WhoWeAre from './components/sections/WhoWeAre';
import OurWork from './components/sections/OurWork';
import Macbook from './components/sections/Macbook';
import Portfolio from './components/sections/Portfolio';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import WhatWeDo from './components/sections/WhatWeDo';
import WhatsAppBtn from './components/WhatsAppBtn';

function App() {

  return (
    <>
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded focus:shadow-lg"
      >
        Skip to main content
      </a>
      
      <Navbar />
      <main id="main-content">
        <Home />
        <WhatWeDo />
        <WhoWeAre />
        <OurWork />
        <Macbook />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBtn />
    </>
  )
}

export default App

import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import EventDetails from "./components/EventDetails";
import Venue from "./components/Venue";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import { burstConfetti } from "./lib/confetti";

const Home = () => {
  useEffect(() => {
    const t = setTimeout(() => burstConfetti(), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <main data-testid="birthday-page" className="bg-[#FFFDF7]">
      <Nav />
      <div id="hero">
        <Hero />
      </div>
      <div id="countdown">
        <Countdown />
      </div>
      <div id="details">
        <EventDetails />
      </div>
      <div id="venue">
        <Venue />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <Footer />
      <Toaster position="bottom-center" richColors />
    </main>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/invited" element={<Home />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

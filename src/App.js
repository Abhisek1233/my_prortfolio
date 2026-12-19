import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { DarkModeProvider } from './contexts/DarkModeContext';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LiquidBackground from './components/LiquidBackground';

function App() {
  return (
    <DarkModeProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <div className="min-h-screen relative transition-colors duration-300">
            <LiquidBackground />
            <Header />
            <main>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Hero />
                      <About />
                      <Skills />
                      <Projects />
                      <Experience />
                      <Contact />
                    </>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </MotionConfig>
    </DarkModeProvider>
  );
}

export default App;

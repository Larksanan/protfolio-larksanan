import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Header from "./Header";
import Home from "./Home";
import About from "./About";
import Work from "./Work";
import Skills from "./Skills";
import Contact from "./Contact";
import Footer from "./footer";
import "./theme.css";

export default function App() {
  return (
    <ThemeProvider>
      <Header />
      <Home />
      <About />
      <Work />
      <Skills />
      <Contact />
      <Footer />
    </ThemeProvider>
  );
}
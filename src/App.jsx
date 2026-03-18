import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./components/pages/Home";
import Contact from "./components/pages/Contact";
import About from "./components/pages/About";

function App() {

  const [currentPage, setCurrentPage] = useState("home");

  return (
    <div>
      <Header 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
      />

      {currentPage === "home" && <Home />}
      {currentPage === "contact" && <Contact />}
      {currentPage === "about" && <About />}
    </div>
  );
}

export default App;
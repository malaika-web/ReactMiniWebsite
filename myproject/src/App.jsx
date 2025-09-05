import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Contact from "./components/Contact/Contact";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="App">
      <Navbar setPage={setPage} cartCount={cart.length} />
      
      {page === "home" && <Home />}
      {page === "about" && <About addToCart={addToCart} />}
      {page === "contact" && <Contact />}

      <Footer />
    </div>
  );
}

export default App;

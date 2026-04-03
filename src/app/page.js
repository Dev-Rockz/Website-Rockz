"use client";
import Header from "../components/Header/Header";
import Home from "../components/Home/Home";
import Products from "../components/Projects/Projects";
import About from "../components/About/About";
import Footer from "../components/Footer/Footer";

export default function Page() {
  return (
    <div>
      <Header />
      <Home />
      <About />
      <Products />
      <Footer />
    </div>
  );
}

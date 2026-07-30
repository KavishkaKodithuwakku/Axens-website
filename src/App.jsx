import "./index.css";
import Navbar from "./components/Navbar/navbar";
import Home from "./sections/Home/home";
import About from "./sections/About/about";
import Services from "./sections/Services/services";
import WhyUs from "./sections/WhyUs/whyus";
import FAQ from "./sections/FAQ/faq";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Services />
      <WhyUs />
      <FAQ />

      {/* Other Sections */}
    </>
  );
}

export default App;
import "./index.css";
import Navbar from "./components/Navbar/navbar";
import Home from "./sections/Home/home";
import About from "./sections/About/about";
import Services from "./sections/Services/services";
import WhyUs from "./sections/WhyUs/whyus";
import FAQ from "./sections/FAQ/faq";
import CTA from "./sections/CTA/cta";
import Footer from "./components/Footer/footer";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Services />
      <WhyUs />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
import "./index.css";
import Navbar from "./components/Navbar/navbar";
import Home from "./sections/Home/home";
import About from "./sections/About/about";
import Services from "./sections/Services/services";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Services />

      {/* Other Sections */}
    </>
  );
}

export default App;
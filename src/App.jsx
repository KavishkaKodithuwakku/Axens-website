import "./index.css";
import Navbar from "./components/Navbar/navbar";
import Home from "./sections/Home/home";
import About from "./sections/About/about";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />

      {/* Other Sections */}
    </>
  );
}

export default App;
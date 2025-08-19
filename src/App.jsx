import Navbartop from "./Components/Navbar";
import Footer from "./Components/Footer";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";
import ContenedorPrinsipal from "./Components/ContenedorPrinsipal";

function App() {
  return (
    <>
      <Navbartop />
      <main>
          <ContenedorPrinsipal />
      </main>

      <Footer />
    </>
  );
}

export default App;

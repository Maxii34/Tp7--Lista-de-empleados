import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbartop from "./Components/Navbar";
import Footer from "./Components/Footer";
import ContenedorPrinsipal from "./Components/ContenedorPrinsipal";
import "./App.css";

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

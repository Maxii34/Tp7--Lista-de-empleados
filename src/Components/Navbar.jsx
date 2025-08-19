import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

const Navbartop = () => {
  return (
    <Navbar expand="lg" className="bg-body-tertiary border border-bottom shadow">
      <Container>
        <Navbar.Brand href="#home">Lista de Empleados</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#link" className="btn btn-dark text-light shadow mx-1"><i className="bi bi-github"></i> Repocitorio</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navbartop;

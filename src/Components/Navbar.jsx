import { Button } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";

const Navbartop = () => {
  return (
    <Navbar expand="lg" className="bg-body-dark border border-bottom shadow">
      <Container>
        <Navbar.Brand href="#home">Lista de Empleados</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Button variant="dark" href="" className="mx-1"><i className="bi bi-github"></i> Repocitorio</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navbartop;

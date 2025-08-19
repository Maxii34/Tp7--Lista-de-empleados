import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import CardsEmpleados from "./CardsEmpleados";

const ContenedorPrinsipal = () => {
  return (
    <section className="d-flex justify-content-center align-items-center my-5">
      <div className="col-12 col-md-6 col-lg-6">
        <div className="card p-4 shadow">
          <Form>
            <div className="d-flex mb-3">
              <Form.Control
                type="text"
                placeholder="Agrega el nombre del nuevo empleado.."
                className="me-2"
              />
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </div>
          </Form>

          {/* Contenedor para las cards debajo del input */}
          <div className="w-100 mt-3">
            {/* Acá van las cards que agregues dinámicamente */}
            <CardsEmpleados />
            <CardsEmpleados />
            <CardsEmpleados />
            <CardsEmpleados />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContenedorPrinsipal;

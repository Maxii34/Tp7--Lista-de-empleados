import { ListGroup } from "react-bootstrap";


const CardsEmpleados = ({ empleados }) => {

  return (
    <ListGroup.Item className="card mb-2 text-center shadow border">
      <div className="empleado-card">
        <img
          src="https://img.freepik.com/vector-premium/perfil-hombre-dibujos-animados_18591-58483.jpg"
          alt="perfil empleado"
          className="empleado-img"
        />
        <div className="w-100 bg-light rounded p-3 d-flex align-items-center">
        <h6 className="empleado-nombre w-100">
          <b>Empleado:</b> {empleados}
        </h6>
        </div>
      </div>
    </ListGroup.Item>
  );
};

export default CardsEmpleados;

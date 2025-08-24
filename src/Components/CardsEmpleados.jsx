import { ListGroup } from "react-bootstrap";

const CardsEmpleados = ({empleados}) => {
  return (
    <>
      <ListGroup.Item className="card p-3 mb-2 text-center">
      <div className="empleado-card">
        <img
          src="https://img.freepik.com/vector-premium/perfil-hombre-dibujos-animados_18591-58483.jpg"
          alt="perfil empleado"
          className="empleado-img"
        />
        <h6 className="empleado-nombre">Empleado: {empleados}</h6>
      </div>
    </ListGroup.Item>
    </>
  );
};

export default CardsEmpleados;

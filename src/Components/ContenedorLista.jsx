import { ListGroup } from "react-bootstrap";
import CardsEmpleados from "./CardsEmpleados";

const ContenedorLista = ({ empleados }) => {
  return (
    <ListGroup className="mt-5">
      {empleados.map((empleados, indice) => (
        <CardsEmpleados key={indice} empleados={empleados} />
      ))}
    </ListGroup>
  );
};

export default ContenedorLista;

import { ListGroup } from "react-bootstrap";
import CardsEmpleados from "./CardsEmpleados";


const ContenedorLista = ({empleados}) => {
    return (
        <ListGroup className="mt-5">
            {empleados.map((empleado, indice)=> <CardsEmpleados key={indice} />)
            }
            
        </ListGroup>
    );
};

export default ContenedorLista;
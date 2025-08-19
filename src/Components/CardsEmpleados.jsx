
const CardsEmpleados = ({ nombreEmpleados }) => {
  return (
    <>
      <div className="card p-2 mb-2">
          <div className="d-flex justify-content-around">
            <div className="">
              <img
                src="https://img.freepik.com/vector-premium/perfil-hombre-dibujos-animados_18591-58483.jpg"
                alt="perfil empleado"
                className="img-fluid rounded mx-2"
                style={{ width: "90px", height: "90px", objectFit: "cover" }}
              />
            </div>

            <div className="py-1 mx-2 w-100">
              <h6 className="mx-1">Nombre:{nombreEmpleados}</h6>
            </div>
          </div>
      </div>
    </>
  );
};

export default CardsEmpleados;

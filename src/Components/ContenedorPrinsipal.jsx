import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useForm } from "react-hook-form";
import { use, useState } from "react";
import ContenedorLista from "./ContenedorLista";
import { Container } from "react-bootstrap";

const ContenedorPrinsipal = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [empleados, setEmpleados] = useState([]); // Estado para almacenar los empleados

  const AgregarTarea = (data) => {
    console.log(data.empleado);
    // Aquí puedes agregar lógica para agregar empleados
    setEmpleados([...empleados, data.empleado]); // Agrega el nuevo empleado al estado
    reset();
  };

  return (
    <Container>
      <section className="d-flex justify-content-center align-items-center my-5">
        <div className="col-12 col-md-6 col-lg-6">
          <div className="card p-4 shadow">
            <Form
              onSubmit={handleSubmit(AgregarTarea, (errors) => {
                console.log(errors);
              })}
            >
              <div className="d-flex mb-3">
                <Form.Control
                  type="text"
                  placeholder="Agrega el nombre del nuevo empleado.."
                  {...register("empleado", {
                    required: "El campo es obligatorio",
                    minLength: {
                      value: 3,
                      message: "Lo mínimo es de 3 caracteres",
                    },
                    maxLength: {
                      value: 50,
                      message: "Lo máximo es de 50 caracteres",
                    },
                  })}
                />
                <Button variant="primary" type="submit">
                  Agregar
                </Button>
              </div>
              {errors.empleado && (
                <span className="text-danger">{errors.empleado.message}</span>
              )}
            </Form>
          </div>
          <ContenedorLista empleados={empleados} />
        </div>
      </section>
    </Container>
  );
};

export default ContenedorPrinsipal;

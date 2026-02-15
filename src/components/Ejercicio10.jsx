import TarjetaUsuario from "./TarjetaUsuario";

const Ejercicio10 = () => {
  const usuarios = [
    { id: 1, nombre: "Andrés", edad: 20, activo: true },
    { id: 2, nombre: "Beatriz", edad: 17, activo: true },
    { id: 3, nombre: "Carlos", edad: 25, activo: false },
    { id: 4, nombre: "", edad: 30, activo: true }, 
  ];

  const puedeVerDetalle = (usuario) => {
    return usuario.activo && usuario.edad >= 18;
  };

  return (
    <div>
      <h2>Ejercicio 10: Gestión de Usuarios</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {usuarios.map((user) => (
          <TarjetaUsuario 
            key={user.id}
            nombre={user.nombre}
            edad={user.edad}
            activo={user.activo}
            puedeVer={puedeVerDetalle(user)}
            alHacerClick={() => alert(`Detalles de ${user.nombre || "Usuario"}`)}
          />
        ))}
      </div>
    </div>
  );
};

export default Ejercicio10;
const Ejercicio8 = () => {
  const logueado = true; 
  const rol = "admin";   

  return (
    <div>
      <h2>Ejercicio 8: Control de Acceso</h2>
      <p>
        {!logueado 
          ? "Inicie sesión" 
          : rol === "admin" 
            ? "Panel Admin" 
            : "Panel Usuario"}
      </p>
    </div>
  );
};

export default Ejercicio8;
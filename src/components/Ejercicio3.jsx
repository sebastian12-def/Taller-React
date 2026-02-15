const Ejercicio3 = () => {
  const mensajeEstado = (activo) => {
    if (activo) {
      return <span>Activo</span>;
    } else {
      return <span>Inactivo</span>;
    }
  };

  return (
    <div>
      <h2>Ejercicio 3</h2>
      <p>Estado del usuario 1: {mensajeEstado(true)}</p>
      <p>Estado del usuario 2: {mensajeEstado(false)}</p>
    </div>
  );
};

export default Ejercicio3;
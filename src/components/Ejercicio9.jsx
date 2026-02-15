const Ejercicio9 = () => {
  const notificaciones = ["Nuevo mensaje", "Error de sistema", "Tarea asignada"];
  const mostrarNotificaciones = true;

  return (
    <div>
      <h2>Ejercicio 9: Notificaciones</h2>
      {mostrarNotificaciones && notificaciones.length > 0 ? (
        <ul>
          {notificaciones.map((nota, index) => (
            <li key={index}>{nota}</li>
          ))}
        </ul>
      ) : (
        <p>No hay notificaciones</p>
      )}
    </div>
  );
};

export default Ejercicio9;
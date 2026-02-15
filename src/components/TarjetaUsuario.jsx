const TarjetaUsuario = ({ nombre, edad, activo, puedeVer, alHacerClick }) => {
  return (
    <div style={{ border: '1px solid black', margin: '10px', padding: '10px' }}>
      <h4>Nombre: {nombre || "Usuario anónimo"}</h4>
      <p>Edad: {edad}</p>
      <p>Estado: {activo ? "Activo" : "Inactivo"}</p>
      {puedeVer && (
        <button onClick={alHacerClick}>Ver detalle</button>
      )}
    </div>
  );
};

export default TarjetaUsuario;
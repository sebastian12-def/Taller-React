import SaludoUsuario from "./SaludoUsuario";
const Ejercicio6 = () => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <h2>Ejercicio 6: Uso de Props</h2>
      <SaludoUsuario mensaje="Bienvenido" nombre="Juan" />
      <SaludoUsuario mensaje="Hola de nuevo" nombre="María" />
      <SaludoUsuario mensaje="Qué bueno verte" nombre="Carlos" />
    </div>
  );
};

export default Ejercicio6;
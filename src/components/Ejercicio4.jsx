const Ejercicio4 = () => {
  const productos = [
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 50 },
    { id: 3, nombre: "Teclado", precio: 120 },
  ];

  return (
    <div>
      <h2>Ejercicio 4: Lista de Productos</h2>
      <div style={{ display: 'flex', gap: '10px' }}>
        {productos.map((producto) => (
          <div 
            key={producto.id} 
            style={{ border: '1px solid black', padding: '10px', borderRadius: '8px' }}
          >
            <h4>{producto.nombre}</h4>
            <p>Precio: ${producto.precio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ejercicio4;
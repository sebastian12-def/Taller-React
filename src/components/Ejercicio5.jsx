const Ejercicio5 = () => {
  const productos = [
    { id: 1, nombre: "Laptop", precio: 2500, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 50, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 120, stock: 10 },
  ];

  return (
    <div>
      <h2>Ejercicio 5: Control de Stock</h2>
      <div style={{ display: 'flex', gap: '10px' }}>
        {productos.map((producto) => (
          <div 
            key={producto.id} 
            style={{ border: '1px solid black', padding: '10px', borderRadius: '8px' }}
          >
            <h4>{producto.nombre}</h4>
            <p>Precio: ${producto.precio}</p>
            <p style={{ color: producto.stock > 0 ? 'green' : 'red' }}>
              {producto.stock > 0 ? "Disponible" : "Agotado"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ejercicio5;
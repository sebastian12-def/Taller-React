const Ejercicio2 = () => {
    const calcularEdad = (anioNacimiento) => {
        const anioActual = 2026; 
        return anioActual - anioNacimiento;
    };
    return (
        <div>
            <h2>Ejercicio 2: Cálculo de Edades</h2>
            <p>persona 1 nacio en 1990: {calcularEdad(1990)}</p>
            <p>persona 2 nacio en 2015: {calcularEdad(2015)}</p>
            <p>persona 3 nacio en 2004: {calcularEdad(2004)}</p>
        </div>
    );
}
export default Ejercicio2;
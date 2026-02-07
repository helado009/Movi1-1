// Función que recibe un arreglo y devuelve la suma de sus elementos
function sumarA(arreglo: number[]): number {
  return arreglo.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
}

// Componente para mostrar el resultado en pantalla
const Suma = () => {
  const arreglo: number[] = [1, 2, 3, 4];
  const resultado: number = sumarA(arreglo);

  return (
    <div>
      <h2>Suma de elementos del arreglo</h2>
       {/* se muestra el arreglo separado por comas */}
      <p>Arreglo: {arreglo.join(", ")}</p>
      <p>Resultado de la suma: {resultado}</p>
    </div>
  );
};

export default Suma;

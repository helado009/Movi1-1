export const Map = () => {
  const arreglo: number[] = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  // map crea un nuevo arreglo dividiendo cada elemento para 5
  const arregloNuevo = arreglo.map((valorActual: number) => {
    return valorActual / 5;
  });

  return (
    <div>
      <h2>Valores divididos para 5</h2>
      <ul>
        {arregloNuevo.map((valor, index) => (
          <li key={index}>{valor}</li>
        ))}
      </ul>
    </div>
  );
};

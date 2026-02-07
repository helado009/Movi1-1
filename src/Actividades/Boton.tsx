import { useState } from "react";

export const Contador = () => {

  const [valor, setValor] = useState<number>(5);
  const contador = (numero: number): void => {setValor(valor + numero);
    //Se suma el valor como setValor(1 + 1) = 2
  };
  return (
    <div>
      <h3>Acumulador: <small>{valor}</small></h3>
      <button onClick={() => contador(1)}>Incrementar</button>
      <button onClick={() => contador(-1)}>Disminuir</button>
    </div>
  );
};

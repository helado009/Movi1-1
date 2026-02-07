
interface Alumno {
    name: string;
    edad: number;
    calificacion: number;
    }
   const alumnos: Alumno[] = [
    {
      name: "Alexis",
      edad: 21,
      calificacion: 7,
    },
    {
      name: "Maria",
      edad: 18,
      calificacion: 9,
    },
    {
      name: "Gerson",
      edad: 22,
      calificacion: 8,
    },
  ];
  
  //  promedio 
  const calcularPro = (alumnos: Alumno[]): number => {
    //si los alumnos es igual a 0 se retorna 0
    if (alumnos.length === 0) return 0;
    const sumaCalificaciones = alumnos.reduce((acumulado, alumno) => acumulado + alumno.calificacion,0);
  return sumaCalificaciones / alumnos.length;
  };
  const Alumno = () => {
    const promedio = calcularPro(alumnos);
    return (
      <div>
        <h1>Promedio de Calificaciones</h1>
        <p>El promedio de las calificaciones es: {promedio}</p>
      </div>
    );
  };
  
  export default Alumno;

  

const Area = (lado: number): number => {
    return lado * lado;
};

const AreaCuadrado = () => {
    
    const lado = 5; 
    const area = Area(lado); 

    return (
        <div>
            <h1>El area del Cuadrado:</h1>
            <p>El área del cuadrado de lado {lado} es: {area} unidades cuadradas.</p>
        </div>
    );
};
export default AreaCuadrado;
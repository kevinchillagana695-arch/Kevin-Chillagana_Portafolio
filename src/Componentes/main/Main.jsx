import "./Main.css"
import estudiante from "../../assets/estudiante.png"


const Main = () => {
    return (
        <main className="principal">
            <div className="principal__retrato">
                <img
                    className="principal__imagen"
                    src={estudiante}
                    alt="Estudiante trabajando en una computadora"
                />
            </div>

            <div className="contenido">
                <p className="principal__texto">
                    ¡Hola! Soy Kevin Chillagana
                </p>

                <h2 className="presentacion__introduccion">
                    Un desarrollador que
                </h2>

                <h3 className="principal__titulo">
                    Convierte desafíos en
                    <span> soluciones tecnológicas.</span>
                </h3>

                <h4 className="principal__nota">
                    Aprendiendo, creando y mejorando a través del código.
                </h4>
            </div>      
        </main>
    )
}

export default Main

import './inicio.css';
import { Link } from 'react-router-dom';

const PantallaInicio = () =>{

    return(
        <div className='home'>
            <h1>¡Hola,
                <br></br>
                <br></br>
                <span className='textoneo'>Neocoast!</span>
            </h1>
            <p>Soy Matias Sosa,
                <br></br>
                Desarrollador full-stack.

            </p>
            <ul className='listaBotones'>
                <li><Link to='/Por-Que-Neocoast' className='linkboton'><span>¿Por qué <span className='textoneo2'>neocoast</span>?</span></Link> </li>
                <li><Link to='/Sobre-mi' className='linkboton'><span>Sobre mí / proyectos</span></Link> </li>
            </ul>
        </div>
    )
}

export default PantallaInicio;
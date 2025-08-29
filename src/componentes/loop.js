import './loop.css';
import { Link } from 'react-router-dom';

const Loop = () =>{

    return(
        <div className='loop'>
            <h1>¿Por qué 
                <br></br>
                <span className='textocoast'>neocoast?</span>
            </h1>
            <p>
                Quiero sumarme a su empresa por su enfoque innovador y su posición destacada en el desarrollo de software. Las reseñas que he leído resaltan su buen ambiente y cercanía entre los equipos, 
                características que valoro y que considero fundamentales para desarrollarme y aprender dentro de la empresa.
            </p>
            <ul className='listaBotones'>
                <li><Link to='/' className='linkk'><span>Volver</span></Link> </li>
                <li><Link to='/Sobre-mi' className='linkk'><span>Sobre mí / proyectos</span></Link> </li>
            </ul>
        </div>
    )
}

export default Loop;
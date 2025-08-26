import React, {useState} from 'react';
import carro1 from '../../Imágenes/Hilux.png';
import carro2 from '../../Imágenes/Rav4.png';
import moto from '../../Imágenes/Honda.png';
import colores from '../../Imágenes/Ave Fénix.png';
import comidas from '../../Imágenes/Comida.png';


function CosasFavoritas (){
    const [isVisible, setIsVisible] = useState(false);
    
      const handleClick = () => {
        setIsVisible(!isVisible);
      };
    
    //Variables de mis cosas favoritas
    const favoritos1= "Carros Favoritos";
    const favoritos1img= carro1;
    const favoritos2img= carro2;
    const favoritos3img= moto; 
    const comidas1= "Comidas Favoritas";
    const comidasimg= comidas;
    const colores1= "Colores Favoritos";
    const coloresimg= colores;

    return(
    <div className='contenedor'>
      <h2>Cosas Favoritas</h2>
      
      <button onClick={handleClick}>
        {isVisible ? 'Ocultar' : 'Mostrar'}
      </button>

      {isVisible && (
        <div>
            <h3>{favoritos1}</h3>
            <img src={favoritos1img} className="carro1" alt="Carros Favoritos"/>
            <img src={favoritos2img} className="carro2" alt="Carros Favoritos"/>
            <img src={favoritos3img} className="moto" alt="Carros Favoritos"/>
            <h3>{comidas1}</h3>
            <img src={comidasimg} className="comidas" alt="Comidas"/>
            <h3>{colores1}</h3>
            <img src={coloresimg} className="colores" alt="Colores"/>
        </div>
      )}
      </div>
    );      
}

export default CosasFavoritas;
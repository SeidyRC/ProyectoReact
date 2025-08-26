import React, {useState} from 'react'; 
import senderismo from '../../Imágenes/Senderismo.png';
import bailar from '../../Imágenes/Dancing.png';
import leer from '../../Imágenes/Leer.png';

function Pasatiempos (){
    const [isVisible, setIsVisible] = useState(false);

  const handleClick = () => {
    setIsVisible(!isVisible);
  };

  //Variables de los pasatiempos
    const pasatiempo1= "Senderismo";
    const pasatiempo1img= senderismo;
    const pasatiempo2= "Bailar";
    const pasatiempo2img= bailar;
    const pasatiempo3= "Leer";
    const pasatiempo3img= leer;
    
    return(
    <div className='contenedor'>
      <h2>Pasatiempos</h2>
      
      <button onClick={handleClick}>
        {isVisible ? 'Ocultar' : 'Mostrar'}
      </button>
      
      {isVisible && (
        <div>
          <h3>{pasatiempo1}-{pasatiempo2}-{pasatiempo3}</h3>
          <img src={pasatiempo1img} className="pasatiempo1" alt="Senderismo"/>
          <img src={pasatiempo2img} className="pasatiempo2" alt="Bailar"/>
          <img src={pasatiempo3img} className="pasatiempo2" alt="Leer"/>
        </div>
      )}
      </div>
    );      
}

export default Pasatiempos;
import React, { useState } from 'react';
import Personaje from '../Props/PropsPersonaje';
import personajeimg from '../../Imágenes/Oogway.jpg';

function ToggleDiv() {
  const [isVisible, setIsVisible] = useState(false);

  const handleClick = () => {
    setIsVisible(!isVisible);
  };

  //Variables del personaje favorito
  const personaje= "Oogway";
  const imagen= personajeimg;
  const descripcion= "El Gran Maestro Oogway era una tortuga anciana y anterior maestro principal del Palacio de Jade.";
  const historia= "Se le atribuye la fundación del Valle de la Paz, la creación del kung fu y el desarrollo de la leyenda del Guerrero Dragón. Una de las filosofías que el maestro Oogway representa, es el taoísmo y se basa en ser despreocupado y no buscar controlar o vivir según un cierto orden, sino estar lo más cerca posible de la naturaleza y del orden natural para lograr la paz interior.";
  const motivo= "Una de sus citas: Tú eres el dueño de tu destino: nadie ni nada puede interponerse entre tú y tu destino excepto tú mismo";
  
  return (
    <div>
      <button onClick={handleClick}>
        {isVisible ? 'Ocultar' : 'Mostrar'}
      </button>
      {isVisible && (
        <div>
        <Personaje personaje={personaje} imagen={imagen} descripcion={descripcion} historia={historia} justificacion={motivo}/>
        </div>
      )}
    </div>
  );
}

export default ToggleDiv;
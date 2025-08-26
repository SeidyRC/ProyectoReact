import React, { useState } from 'react';
import InformacionPerfil from '../Props/PropsPerfil';

function ToggleDiv() {
  const [isVisible, setIsVisible] = useState(false);

  const handleClick = () => {
    setIsVisible(!isVisible);
  };

  //Variables del perfil
  const nombre= "Seidy Rodríguez Calderón";
  const profesion= "Ingeniera en Telemática";
  const universidad= "Universidad Nacional";
  const puesto= "Jefe UTIC";
  const empresa= "Dirección Nacional de CEN CINAI";


  return (
    <div>
      <button onClick={handleClick}>
        {isVisible ? 'Ocultar' : 'Mostrar'}
      </button>
      {isVisible && (
        <div>
        <InformacionPerfil nombre={nombre} profesion={profesion} universidad={universidad} puesto={puesto} empresa={empresa}/>
        </div>
      )}
    </div>
  );
}

export default ToggleDiv;
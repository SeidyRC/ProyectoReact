import './App.css';
import Informacion from './Componentes/Componentes/CompInformacion';
import Pasatiempos from './Componentes/Componentes/CompPasatiempos';
import CosasFavoritas from './Componentes/Componentes/CompCosasFavoritas';
import PersonajeFavorito from './Componentes/Componentes/CompPersonaje';
import EstadoMostrar from './Componentes/Estados/MostrarPerfil';
import MostrarPersonaje from './Componentes/Estados/MostrarPersonaje';
import AgendaContactosInteractiva from './Componentes/Estados/AgendaContactos';
import AgregarContacto from './Componentes/Estados/AgregarContactos';
import { useState } from 'react';

function App() {
  const [contactos, setContactos] = useState([]);

  const handleAgregarContacto = (newContacto) =>{
    setContactos([...contactos, newContacto]);
  };

  return (
    <>
    <div className="contenedor">
    <Informacion/>
    <EstadoMostrar/>
    </div>

    <Pasatiempos/>

    <CosasFavoritas/>

    <div className='contenedor'>
    <PersonajeFavorito/>
    <MostrarPersonaje/>
    </div>

    <div className='contenedorlista'>
    <h2>Nuevos Contactos</h2>
    <AgregarContacto onAgregarContacto={handleAgregarContacto}></AgregarContacto>
    </div>
    <div className='contenedortabla'>
    <AgendaContactosInteractiva contactos={contactos}/>
    </div>

    </>
  );
}

export default App;

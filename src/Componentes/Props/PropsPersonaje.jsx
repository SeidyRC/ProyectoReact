function PropsPersonaje ({personaje, imagen, descripcion, historia, justificacion}){
return (
        <div>
            <h2>¿Quién es?</h2>
            <h2>{personaje}</h2>
            <img src={imagen} className="imagen" alt=""/>
            <h2>Descripción:</h2><h3>{descripcion}</h3>
            <h2>Breve historia:</h2><h3>{historia}</h3>
            <h2>Justificación:</h2><h3>{justificacion}</h3>
        </div>
    )
}

export default PropsPersonaje;
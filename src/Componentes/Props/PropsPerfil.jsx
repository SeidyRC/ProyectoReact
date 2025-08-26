function PropsInformacionPerfil ({nombre, profesion, universidad, puesto, empresa}){
    return (
        <div>
            <h2>Nombre Completo: {nombre}</h2>
            <h2>Profesión: {profesion}</h2>
            <h2>Institución donde estudié: {universidad}</h2>
            <h2>Puesto: {puesto}</h2>
            <h2>Institución donde laboro: {empresa}</h2>
        </div>
    )
}

export default PropsInformacionPerfil;
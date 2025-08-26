import React, {useState} from "react";

const AddContact =({ onAddContact}) => {
    //const [id, setId] = useState ('');
    const [nombre, setNombre] = useState ('');
    const [telefono, setTelefono] = useState ('');
    const [email, setEmail] =useState ('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nombre && telefono && email){
            onAddContact({nombre, telefono, email});
            //setId('d4');
            setNombre('');
            setTelefono('');
            setEmail('');
        }
    };

    return(
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={nombre}
                onChange={(e)=> setNombre(e.target.value)}
                placeholder="Nombre"
            />
            <input
                type="text"
                value={telefono}
                onChange={(e)=> setTelefono(e.target.value)}
                placeholder="Teléfono"
            />            
            <input
                type="email"
                value={email}
                onChange={(e)=> setEmail(e.target.value)}
                placeholder="Correo"
            />
            <button type="submit">Agregar contacto</button>
        </form>
    );
};

export default AddContact;
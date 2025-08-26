import React, {useState} from "react";

export default function ListaContactos() {

    const[contactos, setContactos] = useState([
        {id: "a1", nombre: "Seidy Rodríguez Calderón", telefono: "8356-4410", email:"seidyrc@gmail.com"},
        {id: "b2", nombre: "Luis Diego Montero Salas", telefono: "7234-2123", email:"monterold@gmail.com"},
        {id: "c3", nombre: "Verónica Gutiérrez Astúa", telefono: "6435-7678", email:"veroguti05@gmail.com"},
        {id: "d4", nombre: "", telefono: "", email: ""},
    ]);
   
    //Eliminar Contactos
    const EliminarContacto =(id)=>{
        setContactos(evts => evts.filter(e => e.id !== id ));
    }

    return (
        <div>
            <h2>Lista de Contactos</h2>
            <table border={1}>
            <thead>
                <tr>
                    <th>Nombre Completo</th>
                    <th>Teléfono</th>
                    <th>Email</th>
                    <th>Acción</th>
                </tr>
            </thead>
            <tbody>
                {contactos.map(e=>(
                    <tr key={e.id}>
                        <td>{e.nombre}</td>
                        <td>{e.telefono}</td>
                        <td>{e.email}</td>
                        <td>
                            <button onClick={()=> EliminarContacto(e.id)}>Eliminar</button>
                        </td>
                    </tr>
                ))}
            </tbody>
            </table>
        </div>
    )

}


import React from "react";

class MiVista extends React.Component {
    state= {incidencias :[
        {
            id_incidencia: 1,
            id_usuario: 'e768590345h',
            titulo: "Proyector avieriado en el aula 2",
            descripcion: "El proyector no enciende y la lampara parece dañada",
            categortia: "Hardware",
            nivel_urgencia: "Alta",
            fecha_registro: "2025-10-03",
            estado: "Abierta",
            ubicacion: "A301"
        },
         {
            id_incidencia: 2,
            id_usuario: 'e235439802s',
            titulo: "Ordenador de secretaria no enciende",
            descripcion: "El equipo no responde al presionar el boton de encendido",
            categortia: "Hardware",
            nivel_urgencia: "Media",
            fecha_registro: "2025-10-02",
            estado: "En proceso",
            ubicacion: "B205"
        },
        {
            id_incidencia: 3,
            id_usuario: 'e765849381b',
            titulo: "Impresora sin conexión",
            descripcion: "La impresora de la sala de profesores no aparece en la red",
            categortia: "Red/Impresion",
            nivel_urgencia: "Alta",
            fecha_registro: "2025-10-01",
            estado: "Resuelta",
            ubicacion: "Sala de Profesores"
        },
        
        

        
    ]};

    render() {
        return (
            <div >
                <ul>
                    {this.state.incidencias.map((i) => (
                        <li key={i.id_incidencia}> titulo:<strong> {i.titulo}</strong><br></br>,
                        descripcion: <strong>{i.descripcion}</strong><br></br>,
                        usuario: <strong>{i.id_usuario}</strong><br></br>,
                        ubicacion: <strong>{i.ubicacion}</strong><br></br><br></br></li>
                    ))}
                </ul>
            </div>
        );
    }
}
  export default MiVista;
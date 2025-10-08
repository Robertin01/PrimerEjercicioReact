
import React from "react";

class MiVista extends React.Component {
    render() {
        return (
            <div className='lista'>
                <h3>{this.props.titulo}</h3>
                <ul>
                    <li>{this.props.personas[0]}</li>
                    <li>{this.props.personas[1]}</li>
                    <li>{this.props.personas[2]}</li>
                </ul>
            </div>
        );
    }
}
  export default MiVista;
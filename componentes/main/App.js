
import './App.css';

import Mivista from '../Mivista.js';
import Header from '../header/Header.js';
import Footer from '../footer/Footer.js';     

function App() {
  return (
    <div>
      <Header/>
      <h1>Hola Mundo!</h1>
      <h2>Mi primer componente con React</h2>
      <div className='parrafo'>
        <p>Bienvenido a mi aplicación, esto fue creado con JavaScript en React</p>
      
      </div>
      <Mivista titulo="Listado de personas" personas={['Juan', 'Ana', 'Noe']} />
      <Mivista titulo="Listado de personas 2" personas={['Pedro', 'Luis', 'Maria']} />
      <Mivista titulo="Listado de personas 3" personas={['Sofia', 'Lucia', 'Marta']} />
      <Footer/>
    </div>
    
  );
}

export default App;

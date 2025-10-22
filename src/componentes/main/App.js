
import './App.css';

import Mivista from '../Mivista.js';
import Header from '../header/Header.js';
import Footer from '../footer/Footer.js';     

function App() {
  return (
    <div>
      <Header/>
      <h1>Mi aplicación!</h1>
      <div className='parrafo'>
        <p>Esta aplicación muestra el contenido almacenado de mi app</p>
      
      </div>
      <Mivista />

      <Footer/>
    </div>
    
  );
}

export default App;

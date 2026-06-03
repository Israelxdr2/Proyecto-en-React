
import { useState } from "react";
import CardTerror from "./CardTerror";
import CardComedia from "./CardComedia";
import CardAccion from "./CardAccion";
import CardRomance from "./CardRomance";

import "./Hero.css";



function Hero() {
  
  const [terror, setTerror] = useState(false);
  const [comedia, setComedia] = useState(false);
  const [accion, setAccion] = useState(false);
  const [romance, setRomance] = useState(false);
  

  return (
    <>
      <section id="categorias"  className="hero" >
        <section id="descripcion" className="hero">
        <h2 className="hero-title">Lo Mejor Del Cine</h2>
        <p className="hero-description">
        Una selección curada de los títulos que han sido relevantes en los ultimos años, separados por algunas categorias
        Filtra por tu género favorito y encuentra informacion sobre el genero que mas te gusta.
        </p>

        <p className="hero-subtitle">
         Géneros disponibles:
        </p>
        
        </section>
        
        <div className="buttons">
          <button onClick={() => setTerror(!terror)}>
            {terror ? 'Ocultar' : 'Terror'}
          </button>
          
          {terror && ( <CardTerror/> )}
        </div> 

        <div className="buttons">     
           <button onClick={() => setComedia(!comedia)}>
            {comedia ? 'Ocultar' : 'Comedia'}
          </button>
     
          {comedia && (<CardComedia/>)}
        </div> 

       <div className="buttons">  
           <button onClick={() => setAccion(!accion)}>
            {accion ? 'Ocultar' : 'Accion'}
          </button>
     
          {accion && (<CardAccion/>)}
        </div> 


        <div className="buttons"> 
          <button onClick={() => setRomance(!romance)}>
            {romance ? 'Ocultar' : 'Romance'}
          </button>
     
          {romance && (<CardRomance/>)}
         </div> 
      
      
      </section> 
    </>
  );
}

export default Hero;
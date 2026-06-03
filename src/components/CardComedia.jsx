import Barbie from "../assets/Barbie.png";
import Qpa2 from "../assets/Qpa2.png";
import homealone from "../assets/homealone.png";
import ted from "../assets/ted.png";
import Nem from "../assets/Nem.png";

import "./CardComedia.css";

function CardComedia(){
   
    return(
   
        <section className="comedia-container">
            <div className="comedy-card">
            <img className="movie-image" src={Barbie} alt="Barbie" width="150" height="150" />
                <h2>Barbie</h2>
                
                <ul className="movie-info">
                <li>Año: 2023</li>
                <li>Top: "#1"</li>
                <li>Taquilla: "$1,445M"</li>
                <li>Detalle: "La comedia satírica que rompió récords históricos y se convirtió en un fenómeno mundial."</li>
                </ul>
                
            </div>
            
             <div className="comedy-card">
            <img  className="movie-image" src={Qpa2} alt="Qpa2" width="150" height="150" />
                <h2>¿Que paso ayer II?</h2>
                
                <ul className="movie-info">
                <li>Año: 2011</li>
                <li>Top: "#2"</li>
                <li>Taquilla: "$586M"</li>
                <li>Detalle: "La caótica manada despierta en Bangkok enfrentando una resaca aún peor que la primera."</li>
                </ul>
                
            </div>
            
            <div className="comedy-card">
            <img className="movie-image" src={ted} alt="ted" width="150" height="150" />
                <h2>TED</h2>
                
                <ul className="movie-info">
                <li>Año: 2012</li>
                <li>Top: "#3"</li>
                <li>Taquilla: "$549M"</li>
                <li>Detalle: "Un oso de peluche grosero y fiestero pone a prueba la madurez de su dueño."</li>
                </ul>
                
            </div>
            
            <div className="comedy-card">
            <img className="movie-image" src={Nem} alt="Nem" width="150" height="150" />
                <h2>Una Noche en el Museo</h2>
                
                <ul className="movie-info">
                <li>Año: 2006</li>
                <li>Top: "#4"</li>
                <li>Taquilla: "$574M"</li>
                <li>Detalle: "Ben Stiller descubre que las exhibiciones cobran vida por una maldición egipcia."</li>
                 </ul>
                
            </div>
           
           
            <div className="comedy-card">
            <img  className="movie-image" src={homealone} alt="homealone" width="150" height="150" />
                <h2>Home Alone</h2>
                
                <ul className="movie-info">
                <li>Año: 1990</li>
                <li>Top: "#5"</li>
                <li>Taquilla: "$476M"</li>
                <li>Detalle: "El clásico navideño donde un niño defiende su casa de dos torpes ladrones."</li>

                </ul>
                
            </div>
            
        </section>

    
)
}

export default CardComedia;
import Rp7 from "../assets/Rp7.png";
import Topgun from "../assets/Topgun.png";
import Rp8 from "../assets/Rp8.png";
import skyfall from "../assets/skyfall.png";
import Rp6 from "../assets/Rp6.png";

import "./CardAccion.css";

function CardAccion(){
   
    return(
   
        <section className="accion-container">
            <div className="accion-card">
            <img className="movie-image" src={Rp7} alt="Rp7" width="150" height="150" />
                <h2>Rapidos y Furiosos 7</h2>
                
                <ul className="movie-info">
                <li>Año: 2015</li>
                <li>Top: "#1"</li>
                <li>Taquilla: "$1,515M"</li>
                <li>Detalle: "La despedida de Paul Walker que rompió la taquilla con autos voladores y acción al límite."</li>
                </ul>
                
            </div>
            
             <div className="accion-card">
            <img className="movie-image" src={Topgun} alt="Topgun" width="150" height="150" />
                <h2>Top Gun</h2>
                
                <ul className="movie-info">
                <li>Año: 2022</li>
                <li>Top: "#2"</li>
                <li>Taquilla: "$1,496M"</li>
                <li>Detalle: "Tom Cruise regresa volando aviones reales en una de las secuelas más exitosas de la historia."</li>
                </ul>
                
            </div>
            
            <div className="accion-card">
            <img  className="movie-image" src={Rp8} alt="Rp8" width="150" height="150" />
                <h2>Rapidos y Furiosos 8</h2>
                
                <ul className="movie-info">
                <li>Año: 2017</li>
                <li> Top: "#3"</li>
                <li>Taquilla: "$1,236M"</li>
                <li>Detalle: "Toretto se vuelve contra su propia familia en una persecución global que incluye submarinos."</li>
                </ul>
                
            </div>
            
            <div className="accion-card">
            <img className="movie-image" src={skyfall} alt="skyfall" width="150" height="150" />
                <h2>Sky Fall</h2>
                
                <ul className="movie-info">
                <li>Año: 2012</li>
                <li>Top: "#4"</li>
                <li>Taquilla: "$1,108M"</li>
                <li>Detalle: "Daniel Craig firma la película más exitosa y aclamada de toda la saga de James Bond."</li>
                </ul>
                
            </div>
           
            <div className="accion-card">
            <img className="movie-image" src={Rp6} alt="Rp6" width="150" height="150" />
                <h2>Rapidos y Furiosos 6</h2>
                
                <ul className="movie-info">
                <li>Año: 2013</li>
                <li>Top: "#5"</li>
                <li>Taquilla: "$788M"</li>
                <li>Detalle: "El equipo se une a Hobbs para derribar a una organización de mercenarios en Londres."</li>
                </ul>
                
            </div>
             
        </section>
)
}

export default CardAccion;
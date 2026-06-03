import Titanic from "../assets/Titanic.png";
import Byb from "../assets/Byb.png";
import sombras from "../assets/sombras.png";
import ghost from "../assets/ghost.png";
import Mujerbonita from "../assets/Mujerbonita.png";

import "./CardRomance.css";

function CardRomance(){
   
    return(
   
        <section className="romance-container">
            <div className="lover-card">
            <img  className="movie-image" src={Titanic} alt="titanic" width="150" height="150" />
                <h2>TITANIC</h2>
                
                <ul className="movie-info">
                <li>Año: 1997</li>
                <li>Top: "#1"</li>
                <li>Taquilla: "$2,264M"</li>
                <li>Detalle: "La épica y trágica historia de amor de Jack y Rose a bordo del barco más famoso del mundo."</li>
                </ul>
                
            </div>
            
             <div className="lover-card">
            <img className="movie-image" src={Byb} alt="Byb" width="150" height="150" />
                <h2>La Bella y la Bestia</h2>
                
                <ul className="movie-info">
                <li>Año: 2017</li>
                <li>Top: "#2"</li>
                <li>Taquilla: "$1,266M"</li>
                <li>Detalle: "La adaptación en acción real del clásico cuento de romance y magia protagonizada por Emma Watson."</li>
                
                </ul>
                
            </div>
            
            <div className="lover-card">
            <img className="movie-image" src={sombras} alt="sombras" width="150" height="150" />
                <h2>50 sombras de grey</h2>
                
                <ul className="movie-info">
                <li>Año: 2015</li>
                <li>Top: "#3"</li>
                <li>Taquilla: "$570M"</li>
                <li>Detalle: "El intenso y controversial romance entre la estudiante Anastasia Steele y el magnate Christian Grey."</li>

                </ul>
                
            </div>
            
            <div className="lover-card">
            <img  className="movie-image" src={ghost} alt="ghost" width="150" height="150" />
                <h2>Ghost: el fantasma del amor</h2>
                
                <ul className="movie-info">
                <li>Año: 1990</li>
                <li>Top: "#4"</li>
                <li>Taquilla: "$505M"</li>
                <li>Detalle: "Un amor que trasciende la muerte; un clásico de los 90 con una de las escenas más icónicas del cine."</li>
                </ul>
                
            </div>
           
            <div className="lover-card">
            <img className="movie-image" src={Mujerbonita} alt="MujerBonita" width="150" height="150" />
                <h2>Mujer Bonita</h2>
                
                <ul className="movie-info">
                <li>Año: 1990</li>
                <li>Top: "#5"</li>
                <li>Taquilla: "$463M"</li>
                <li>Detalle: "La comedia romántica por excelencia que lanzó al estrellato mundial a Julia Roberts."</li>
                
                </ul>
                
            </div>
             
            
        </section>
)
}

export default CardRomance;
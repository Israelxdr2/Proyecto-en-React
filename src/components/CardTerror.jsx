import it from "../assets/it.png";
import Sextosentido from "../assets/Sextosentido.jpg";
import jaws from "../assets/jaws.png";
import leyenda from "../assets/Leyenda.png";
import it2 from "../assets/It2.png";



import "./CardTerror.css";


function CardTerror(){
   

    return(
   
        <section className="terror-container">
            <div className="movie-card">
            <img className="movie-image" src={it} alt="it" width="150" height="150" />
                <h2>IT</h2>
                
                <ul className="movie-info">
                <li>Año: 2017</li>
                <li>Top: #1</li>
                <li>Taquilla: "$704M"</li>
                <li>Detalle: "El terrorífico payaso Pennywise regresa para atormentar a los niños de Derry."</li>
                </ul>
                
            </div>
            
             <div className="movie-card">
            <img className="movie-image" src={Sextosentido} alt="Sextosentido" width="150" height="150" />
                <h2>Sexto Sentido</h2>
                
                <ul className="movie-info">
                <li>Año: 1999</li>
                <li>Top: "#2"</li>
                <li>Taquilla: "$672M"</li>
                <li>Detalle: "El thriller de terror psicológico con el giro más famoso del cine."</li>
                </ul>
                
            </div>
            
            <div className="movie-card">
            <img className="movie-image" src={leyenda} alt="leyenda" width="150" height="150" />
                <h2>Soy leyenda</h2>
            
                <ul className="movie-info">
                <li>Año: 2007</li>
                <li>Top: "#3"</li>
                <li>Taquilla: "$585M"</li>
                <li>Detalle: "Will Smith contra una ciudad de Nueva York infestada de mutantes hambrientos de sangre."</li>
                </ul>
                
            </div>

           
            <div className="movie-card">
            <img  className="movie-image" src={jaws} alt="jaws" width="150" height="150" />
                <h2>Jaws</h2>
                
                <ul className="movie-info">
                <li>Año: 1975</li>
                <li>Top: "#4"</li>
                <li>Taquilla: "$476M"</li>
                <li>Detalle: "El clásico de Spielberg que inventó el concepto de Blockbuster de verano."</li>
                </ul>
                
            </div>

        
            <div className="movie-card">
            <img className="movie-image" src={it2} alt="it2" width="150" height="150" />
                <h2>It chapter 2</h2>
                
                <ul className="movie-info">
                <li>Año: 2019</li>
                <li>Top: "#5"</li>
                <li>Taquilla: "$473M"</li>
                <li>Detalle: "El cierre de la duología que consolidó el éxito de Pennywise."</li>
                </ul>
                
            </div>
        </section>

    
)
}

export default CardTerror;
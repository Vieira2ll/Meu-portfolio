import './style.css'
import Reveal from '../../components/Reveal'


function Skills(){
    return(
        <section className="skills" id="skills">

            <Reveal className="skills-title">
              <span>02. TECNOLOGIAS</span>

              <h2>Minhas <strong>habilidades</strong></h2>

              <p>
                Tecnologias que utilizo e estudo 
                para desenvolver aplicações web
              </p>  
            </Reveal>

            <div className="skills-container">

                <Reveal className="skill-card">
                    <div className="skill-icon html">
                        5
                    </div>

                    <h3>HTML5</h3>

                    <p>
                        Utilizando para estruturar páginas
                         e organizar os elementos de um site
                    </p>

                    <span className="skill-level">
                        Conhecimentos básicos
                    </span>
                </Reveal>

                <Reveal className="skill-card">
                    <div className="skill-icon css">
                        3
                    </div>

                    <h3>CSS3</h3>
                    <p>
                        Utilizado para estilizar páginas
                        criar layouts e desenvolver 
                        interfaces responsivas
                    </p>

                    <span className="skill-level">Conhecimentos básicos</span>
                </Reveal>

                <Reveal className="skill-card">
                    <div className="skill-icon javascript">
                        JS
                    </div>

                    <h3>JavaScript</h3>

                    <p>
                        Utilizado para criar Funcionalidades,
                        interações e lógica de programação
                    </p>
                    <span className="skill-level">
                        Conhecimentos básico
                    </span>
                </Reveal>

                <Reveal className="skill-card">
                    <div className="skill-icon react">⚛

                    </div>

                      <h3>React</h3>

                      <p>Biblioteca JavaScript para criar 
                        interfaces utilizando componentes.
                      </p>

                      <span className="skill-level">
                        Em aprendizado
                      </span>

                </Reveal>
               
            
            </div>
        </section>
    )
}

export default Skills;
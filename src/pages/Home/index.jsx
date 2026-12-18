import './style.css'
import Reveal from '../../components/Reveal';


function Home(){
    return(
        <main className="home" id="home">
          <Reveal className="home-content">

           <span className="home-tag">
             Olá,mundo! Meu nome é
           </span>
            <h1
           >   Diego <span>Henrique</span>
            </h1>
              <h2>
                Desenvolvedor Front-end
              </h2>
               <p>Sou formado em Análise e 
                Desenvolvimento de Sistemas e 
                gosto de transformar ideias em 
                experiências digitais através 
                da programação.</p>

                <div className="home-buttons">
                     <a href="#projects" className="btn-primary">Ver projetos</a>
                     <a href="#contact" className="btn-secondary">Entre em Contato</a>
                </div>
          </Reveal>

           <Reveal className="home-code">
              <div className="code-header">
                <span></span>
                <span></span>
                <span></span>
                <p>developer.js</p>
              </div>

             <div className="code-content">
                <p><span>const</span> Desenvolvedor = {'{'}</p>
                <p className="indent">nome: <span>"Diego Henrique"</span>,</p>
                <p className="indent">profissão: <span>"Front-End"</span>,</p>
                <p className="indent">tecnologias:[</p>
                <p className="indent"> <span>"HTML"</span>,</p>
                <p className="indent"> <span>"CSS"</span>,</p>
                <p className="indent"> <span>"JavaScript"</span>,</p>
                <p className="indent"> <span>"React"</span>,</p>
                <p className="indent">]</p>
                <p> {'}'} </p>
           </div>

           </Reveal>

        </main>
    )
}

export default Home;
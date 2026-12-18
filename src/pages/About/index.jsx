import './style.css'
import Reveal from '../../components/Reveal'


function About(){
    return(
        <section className="about" id="about">

           <div className="about-container">

                <Reveal className="about-content">
                   
                   <span className="about-tag">
                    Conheça um pouco sobre mim
                   </span>

                   <h2>
                    Sobre <span>mim</span>
                   </h2>

                   <p>
                     Olá! Sou Diego Henrique, formado em
                     Análise e Desenvolvimento de Sistemas
                     e apaixonado por tecnologia e programação.
                   </p>

                   <p>
                    Tenho interesse no desenvolvimento Front-End,
                    criando páginas modernas, responsivas e 
                    experiências digitais que facilitem a vida das pessoas.
                   </p>

                   <p>
                    Estou sempre buscando aprender novas 
                    tecnologias e aprimorar minhas habilidades para 
                    desenvolver projetos  cada vez melhores.
                   </p>
                 </Reveal>

                 <Reveal className="about-card">

                    <div className="about-card-header">
                        <span>01</span>
                        <p>Developer-profile.Js</p>
                    </div>

                    <div className="about-card-content">
                         <p><span>Nome:</span> "Diego Henrique"</p>
                         <p><span>Formação:</span> "Análise e Desenvolvimento de Sistemas"</p>
                         <p><span>Area:</span>"Front-End"</p>
                         <p><span>Foco:</span>"Desenvolvimento Web"</p>
                         <p><span>Objetivo:</span>"Evoluir constantemente"</p>
                    </div>
                 </Reveal>

                 </div>


        </section>
    )
}

export default About;
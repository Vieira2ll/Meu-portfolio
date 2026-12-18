import './style.css'
import Reveal from '../../components/Reveal'


function Projects(){
    const projects =[
        {
        id:1,
        title: 'Lista de tarefas',
        description:'Aplicação para organizar tarefas e acompanhar atividades',
        image: '/images/landing-page.png',
        technologies:['HTML', 'CSS', 'JavaScript'],
        github:'#',
        demo:'#',
    },
    {
        id:2,
        title:'Landing page',
        description:'Página responsiva para apresentação de uma empresa',
        image: '/images/landing-page.png',
        technologies:['HTML','CSS','JavaScript'],
        github:'#',
        demo:'#',
    },

    {
        id: 3,
        title:'Dashboard de estudos',
        description:'Painel para organizar estudos e acompanhar atividades',
        image: '/images/landing-page.png',
        technologies:['React', 'CSS', 'JavaScript'],
        github:'#',
        demo:'#',
    },
]

return(
    <section className="projects" id="projects">
        <Reveal className="projects-title">
            <span>03.MEU TRABALHO</span>
            <h2>
                Meus <strong>projetos</strong>
            </h2>

            <p>
                Alguns projetos que desenvolvi 
                utilizando tecnologias web
            </p>
        </Reveal>

        <div className="projects-container">
            {projects.map((project) =>(

                <Reveal className="project-card" key={project.id}>

                    <div className="project-image">
                        <img src={project.image} alt={project.title} />
                    </div>

                    <div className="project-content">

                        <h3>{project.title}</h3>

                        <p>{project.description}</p>

                        <div className="project-technologies">
                            {project.technologies.map((tech)=>(
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <div className="project-buttons">
                            <a href={project.github}>
                                Github
                                </a>

                                <a href={project.demo}>
                                    Visualizar
                                </a>
                        </div>

                    </div>
                </Reveal>
            ))}
        </div>
    </section>
)
}

export default Projects
import './style.css'
import Reveal from '../../components/Reveal'
import {useState} from 'react'
import emailjs from '@emailjs/browser'

function Contact(){
    const [enviando, setEnviando] = useState (false)
    const [status, setStatus] = useState('')
  
   async function handleSubmit(event){
    event.preventDefault()

   const formulario = event.currentTarget

    setEnviando(true)
    setStatus('')

    try{
        await emailjs.sendForm(
            'service_ci9g5xj',
            'template_3evcj3h',
            formulario,
            'JLfl75E_YNMFVFP4F'
        )

        setStatus('Mensagem enviada com sucesso')
        formulario.reset()

    } catch(error) {
        console.error('Erro ao enviar:', error)
        setStatus('Não foi possível enviar a mensagem. Tente novamente')
    } finally {
        setEnviando(false)
    }
   } 

    return(
        <section className="contact" id="contact">
            <Reveal className="contact-title">
                <span>04.VAMOS CONVERSAR?</span>

                <h2>
                    Entre em <strong>contato</strong>
                </h2>

                <p>
                    Tem algum projeto em mente ou uma oportunidade?
                    Entre em contato comigo
                </p>
            </Reveal>

            <div className="contact-container">

                <Reveal className="contact-info">

                    <h3>Vamos Trabalhar juntos?</h3>

                    <p>Estou aberto a conhecer novas oportunidades,
                        desenvolver projetos e trocar experiências
                        na área de tecnologia.
                    </p>

                    <div className="contact-item">
                        <span>E-mail</span>
                        <p>Diegohenrique.devjs@gmail.com</p>
                    </div>

                    <div className="contact-item">
                        <span>GitHub</span>
                        <a href="https://github.com/Vieira2ll"  target="_blank"  rel="noreferrer">Meu-GitHub</a>
                    </div>

                    <div className="contact-item">
                        <span>LinkedIn</span>
                        <a href="https://linkedin.com/in/diego-h-3a91732a7" target="_blank" rel="noreferrer">Meu-LinkedIn</a>
                    </div>

                </Reveal>

                <Reveal as="form" className="contact-form"  onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="name">Seu nome</label>

                        <input
                        type="text"
                        id="name"
                        name="from_name"
                        placeholder="Digite seu nome"
                        required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Seu e-mail</label>

                        <input
                        type="email"
                        id="email"
                        name="from_email"
                        placeholder="Digite seu Email"
                        required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Mensagem</label>

                        <textarea
                        id="message"
                        name="message"
                        placeholder="Escreva Sua mensagem"
                        rows="5"
                        required
                        />
                    </div>

                    <button type="submit" disabled={enviando}>
                        {enviando ? 'Enviando...' : 'Enviar mensagem'}
                    </button>
                    {status && <p className="form-status">{status}</p>}
                </Reveal>
            </div>
        </section>
    )
}

export default Contact;
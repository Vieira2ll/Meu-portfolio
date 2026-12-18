import './style.css'
import {useState} from 'react'


function Header(){
    const [menuAberto, setMenuAberto] = useState(false)

    function toggleMenu(){
        setMenuAberto(!menuAberto)
    }

    return(
        <header className="header">
            <div className="logo">DH<span>.dev</span></div>

            <button className="menu-button"
             onClick={toggleMenu} 
             aria-label="Abrir ou fechar menu" 
             aria-expanded={menuAberto}> {menuAberto ? 'Front-End' : '☰'}</button>


                 <nav className={`navigation ${menuAberto ? 'active' : ''}`}>
                  <a href="#home" onClick={() => setMenuAberto(false)}>inicio</a>
                  <a href="#about" onClick={() => setMenuAberto(false)}>sobre</a>
                  <a href="#skills" onClick={() => setMenuAberto(false)}>Habilidades</a>
                  <a href="#projects" onClick={() => setMenuAberto(false)}>projetos</a>
                  <a href="#contact" onClick={() => setMenuAberto(false)}>contatos</a>
                </nav>
        </header>
    )
}

export default Header;
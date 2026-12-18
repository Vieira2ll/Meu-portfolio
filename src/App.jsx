 import Header from './components/Header';
 import Home from './pages/Home/index.jsx';
 import About from './pages/About/index.jsx';
 import Skills from './pages/Skills/index.jsx';
 import Projects from './pages/Projects/index.jsx';
 import Contact from './pages/Contact/index.jsx';
 import Footer from './components/Footer/index.jsx';
 import Reveal from './components/Reveal/index.jsx';







 function App(){
  return(
    <div>
    
      <Header/>
      <Home/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
      <Footer/>
      <h1>Diego Henrique</h1>
      <p>Desenvolvedor Front-End</p>
      
    </div>
  )
 }

 export default App;

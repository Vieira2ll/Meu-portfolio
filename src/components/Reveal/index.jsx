import {useEffect, useRef, useState} from 'react'
import './style.css'

function Reveal({children, className= '', as: Element = 'div',...props}){

const elementoRef = useRef(null)

const [visivel,setVisivel] = useState(false)

useEffect(()=>{
    
    const observador = new IntersectionObserver((Entradas) => {

        Entradas.forEach((entrada) =>{

            if(entrada.isIntersecting) {
                setVisivel(true)
                observador.unobserve(entrada.target)
            }
        })
    })

    if (elementoRef.current){
        observador.observe(elementoRef.current)
    }

    return () =>{
        observador.disconnect()
    }
},[])

    return(
        <Element 
        {...props}
         ref={elementoRef} className={`reveal ${className} ${visivel ? 'visible' : ''}`}>
            {children} </Element>
        
    )
}

export default Reveal
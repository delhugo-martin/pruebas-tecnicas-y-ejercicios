import { useState } from 'react'
import './App.css'
import {TURNO} from './constantes/constantes.js'
import {RESULTADO} from './constantes/constantes.js'
import confetti from 'canvas-confetti'


export function App(){
 // creamos tablero
    const [tablero, setTablero] = useState(Array(42).fill(null))
    
    //creamos casillas
    const Casilla = ({children, updateCasilla,index})=>{
        // metodo handle dentro de las casillas
        const handleCLick = ()=>{updateCasilla(index)}

        return(
            <div className='casilla ficha' onClick={handleCLick}>
                    {children}
            </div>
        )
   }

    // creamos turnos y rsultados
    const [turno, setTurno] = useState(TURNO.x)
    const [resultado, setResultado] = useState(RESULTADO.partidaEnCurso)
    
    /////// CONTROL DE ESTADO Y LOGICA DE JUEGO //////////////////////////
    const updateCasilla = (index)=>{

        if (tablero[index]) return // control de turno
        if(!tablero[index+7] && index < 35) return // control de posicion de ficha

        const newTablero = [... tablero]
        
        newTablero[index] = turno // la casilla seleccionada toma el valor turno
        setTablero(newTablero)
        // LOGICA DE 4 EN LINEA
        // Hay que trabajar con newTablero pq tiene los estados actualizados
        // La solucion no tiene que depender de donde clickeo, sino verificar
        // todas las posiciones del tablero
        
        // control horizontal
        for(let i=0; i<43;i++){
            if(newTablero[i]===turno
                && newTablero[i+1]===turno
                && newTablero[i+2]===turno
                && newTablero[i+3]===turno){
                confetti()
                ganador()


            }
        }
        // control vertical
        for(let i=0; i<43;i++){ 
            if(newTablero[i]===turno 
                && newTablero[i+7]===turno
                && newTablero[i+14]===turno
                && newTablero[i+21]===turno){
                confetti()
                ganador()


            }
        }
        // control diagonal hacia derecha
        for(let i=0; i<43;i++){ 
            if(newTablero[i]===turno 
                && newTablero[i+8]===turno
                && newTablero[i+16]===turno
                && newTablero[i+24]===turno){
                confetti()

                ganador()


            }
        }
        // control diagonal hacia izquierda
        for(let i=0; i<43;i++){ 
            if(newTablero[i]===turno 
                && newTablero[i+6]===turno
                && newTablero[i+12]===turno
                && newTablero[i+18]===turno){
                confetti()
                ganador()

            }
        }

        const newTurno = turno === TURNO.x ? TURNO.o : TURNO.x
        setTurno(newTurno)
    }//////

    // RESETEO 
    // 39:00
    const handleReset = () => {
        setTablero(Array(42).fill(null))
        setTurno(TURNO.x)
        setResultado(RESULTADO.partidaEnCurso)
    }

    const ganador = () => {
        const newResultado = RESULTADO.ganador
        setResultado(newResultado)

    }
   
   return(
    <main>
    
        <h1>4enLinea</h1>

        <section className='tablero'>
            {tablero.map((_,index)=>{
            return(
                <Casilla
                key={index}
                index={index}
                updateCasilla={updateCasilla} // la pasamos por prop por que esta por fuera
                >
                    {tablero[index]}
                </Casilla>
            )

                })}
        </section>

            {resultado !=='Partida en curso' &&(
                 <section className='modal'>
                    <h1>El ganador es</h1>
                    <h1>{turno}</h1>


                    <button onClick={handleReset}>
                        Resetear el juego
                    </button>
                </section>
            )

            }


  







    </main>


    )}
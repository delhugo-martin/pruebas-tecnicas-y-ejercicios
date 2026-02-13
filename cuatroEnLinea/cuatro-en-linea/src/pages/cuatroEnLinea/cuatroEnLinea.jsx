import './cuatroEnLinea.css'
import { RESULTADO } from '../../constantes/constantes.js'
import { TURNO } from '../../constantes/constantes.js'
import { useState } from 'react'
import confetti from 'canvas-confetti'


export function CuatroEnLinea(){

 // creamos tablero
    const [tablero, setTablero] = useState(Array(42).fill(null))
    const estiloTurno = ''
    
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

         if(!newTablero.includes(null)){
            empate()
            console.log("empate")
        }
        // LOGICA DE 4 EN LINEA
        // Hay que trabajar con newTablero pq tiene los estados actualizados
        // La solucion no tiene que depender de donde clickeo, sino verificar
        // todas las posiciones del tablero
        
        // control horizontal
        for(let i=0; i<43;i++){
            const excluidos_horizontal = [4,5,6,11,12,13,18,19,20,25,26,27,32,33,34]

            if(newTablero[i]===turno
                && newTablero[i+1]===turno
                && newTablero[i+2]===turno
                && newTablero[i+3]===turno){
                if (excluidos_horizontal.includes(i)) {continue}// evitamos los bordes en horizontal
                confetti()
                ganador()
                return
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
                return
            }
        }
        // control diagonal primero hacia derecha
        for(let i=0; i<43;i++){ 
            const excluidos_derecha = [4,5,6,11,12,13,18,19,20]
            if(newTablero[i]===turno 
                && newTablero[i+8]===turno
                && newTablero[i+16]===turno
                && newTablero[i+24]===turno){

                if (excluidos_derecha.includes(i)) {continue}// evitamos los bordes en diagonal
                confetti()
                ganador()
                return
            }
        }
        // control diagonal prmero hacia izquierda
        for(let i=0; i<43;i++){ 
            const excluidos_izquerda = [0,1,2,7,8,9,14,15,16,21,22,23]
            if(newTablero[i]===turno 
                && newTablero[i+6]===turno
                && newTablero[i+12]===turno
                && newTablero[i+18]===turno
                ){
                if (excluidos_izquerda.includes(i)) {continue}// evitamos los bordes en diagonal
                confetti()
                ganador()
                return
            }
        }

        // control de empate


        // cambio de turno
        const newTurno = turno === TURNO.x ? TURNO.o : TURNO.x
        setTurno(newTurno)
    }//////

    // RESETEO 
        const handleReset = () => {
            setTablero(Array(42).fill(null))
            setTurno(TURNO.x)
            setResultado(RESULTADO.partidaEnCurso)
        }

    const ganador = () => {
        const newResultado = RESULTADO.ganador
        setResultado(newResultado)
    }
    const empate = () => {
        const newResultado = RESULTADO.empate
        setResultado(newResultado)
        
    }
    

 
    

       return(
    <main>

        
    
        <h1>4enLinea</h1>

        <section className='sectionMenu'>
            <button onClick={handleReset}>Resetear partida</button>
            <h1 className={estiloTurno}>△</h1>
            <h1 className={!estiloTurno}>○</h1>

        </section>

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

            {resultado ==='Ganador' &&(
                 <section className='modal'>
                    <h1>El ganador es</h1>
                    <h1>{turno}</h1>
                    <button onClick={handleReset}>
                        Resetear partida
                    </button>
                </section>
            )

            }


            {resultado ==='Empate' &&(
                 <section className='modal'>
                    <h1>Empate!</h1>
                    <button onClick={handleReset}>
                        Resetear partida
                    </button>
                </section>
            )

            }
    </main>
    )
}


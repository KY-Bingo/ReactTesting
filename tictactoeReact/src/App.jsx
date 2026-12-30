import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import './App.css'

function Square({value, onClick}){
  return <button className='square' onClick = {onClick}>{value}</button>
}
export function Board(){
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [turn, addTurns] = useState(0);

  function handleClick(index){
    if(squares[index] !== null) return;
    const nextSquares = [...squares]

    if(turn %2 == 0){
      nextSquares[index] = "X"
    }else if(turn %2 == 1){
      nextSquares[index] = "O"
    }

    // Updates our changes from the nextSquares variable into squares again with setSquares
    setSquares(nextSquares)
    addTurns((prevTurn) => prevTurn+1)
    console.log(turn)
  }
  
  return (
    <>
      <section className='row1'>
        {squares.slice(0,3).map((value, i)=>(
          <Square key = {i} value = {squares[i]} onClick ={()=>handleClick(i)}></Square>
        ))}
      </section>
      <section className='row2'>
        {squares.slice(3,6).map((value, i)=>(
          <Square key = {i} value = {squares[i+3]} onClick ={()=>handleClick(i+3)}></Square>
        ))}
      </section>
      <section className='row3'>
        {squares.slice(6,9).map((value, i)=>(
          <Square key = {i} value = {squares[i+6]} onClick ={()=>handleClick(i+6)}></Square>
        ))}
      </section>
    </>
  )
}


// function App() {
//   <Board/>
// }

// export default {App, Board}

// Usando useState()

import './App.css'
import { useState } from 'react'

function App(){

  const [count, setCount] = useState(0)

  const addCount = () => {
    setCount(count + 1)
    console.log(count)
  }

  const [inputEvent, setInputEvent] = useState()

  const changeInput = (event) => {
    setInputEvent(event.target.value)
  }

  return(
    <div className='App'>
      <h1>Kauã Mariano Santinho</h1>
      <p>{count}</p>
      <button onClick={addCount}>addCount</button>

      <input type="text" onChange={changeInput}/>
      <p>{inputEvent}</p>

    </div>
  )
}

export default App

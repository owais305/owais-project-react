import { useState } from 'react'
import './App.css'

function App() {

  const [count, setcount] = useState(0)

  const addcount = () => {
    setcount(count + 1)
  }
  const unaddcount = () => {
   if(count > 0){
    setcount(count-1)
   }
  }
  const reset = () => {
    setcount(0)
  }
  return (
    <>
      <div>
        <div className='container'>
          <h1>Number counter</h1>
          <div className='round'>{count}</div>
          <div className='btn'>
            <button className='add' onClick={addcount}>PLUS</button>
            <button className='reset' onClick={reset}>Reset</button>
            <button className='minus' onClick={unaddcount}>MINUS</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

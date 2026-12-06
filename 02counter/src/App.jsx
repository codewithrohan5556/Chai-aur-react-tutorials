import { useState } from 'react'
import './App.css'

function App() {

  let [counter,setCounter] = useState(15);

  // let counter = 15;
  const addValue = () => {
    console.log("clicked: ",{counter});
    // counter +=1 ;
    setCounter(counter+1)
  }
  
  const removeValue = () => {
    console.log("clicked: ",{counter});
    if (counter > 0) {
      setCounter(counter - 1)
    } else {
      setCounter(0)
    }
  }

return(
  <>
      <h1>Chai aur React</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addValue}>Increment</button>
      <br/>
      <button onClick={removeValue}>Decrement</button>
  </>
)
}

export default App

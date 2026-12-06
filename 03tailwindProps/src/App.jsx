import { useState } from 'react';
import './App.css'
import Card from './components/Card'

function App() {
  const [count,setCount] = useState(0);
  let myObj = {
    username : "hitesh",
    age : 21
  }

  let newArr = [1,2,3,4];

  return (
    <>
      <h1 className="bg-green-400 text-black p-4 rounded-xl mb-4">Hello World</h1>

      <Card username="chaiaurcode" btnText="Clickme"/>
      <br />
      <Card username="rohan" btnText="visitme"/>
      
    </>
  )
}

export default App
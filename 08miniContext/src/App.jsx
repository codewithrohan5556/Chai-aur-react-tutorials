
import './App.css'
import UserContextProvider from './context/UserContextProvider';

function App() {
  
  return (
  <UserContextProvider>
    <h1>React with Coffee</h1>
  </UserContextProvider>
  )
}

export default App

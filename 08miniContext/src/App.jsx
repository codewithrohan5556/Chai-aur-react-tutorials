import moneyImg from './assets/money.jpg'
import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import UserContextProvider from './context/UserContextProvider'

function App() {
  return (
    <UserContextProvider>
      {/* Added flex-col to stack items vertically, removed flex-wrap */}
      <div 
        className="w-full min-h-screen flex flex-col gap-6 justify-center items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${moneyImg})` }}
      >
        {/* Added text color and shadow so it's readable over the money image */}
        <h1 className="text-white text-3xl font-bold text-center  drop-shadow-lg px-4">
          React with Chai and share is important
        </h1>
        
        <Login />
        <Profile />
      </div>
    </UserContextProvider>
  )
}

export default App
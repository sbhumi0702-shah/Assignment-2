import { createContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './components/Home'

export const UserContext = createContext();
function App() {
   const UserInfo = {
    "name":"Raj Mehta",
    "email":"raj@gmail.com",
    "class":"MCA"
   }
   return (
    <>
    <div>
     <UserContext.Provider value={UserInfo}>
      <Home/>
     </UserContext.Provider>
    </div>
    </>
   );
}
export default App

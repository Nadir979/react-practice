
import { createContext, useState } from 'react'
import './App.css'
import ChildA from './components/ChildA';


// step1: Create Context
// const UserContext = createContext();
// step2: wrap all the child inside a provider
// step3: pass value
// step4: consume value

const ThemeContext = createContext();

function App() {

  // const [user, setUser] = useState({name:"Nadir"})

  const [theme, setTheme] = useState('light')

  return (

    <ThemeContext.Provider value={{theme, setTheme}}>
      <div id='container' style={{backgroundColor:theme==='light'?'beige':'black'}}>
        <ChildA />
      </div>

    </ThemeContext.Provider>

    // <>
    //   <UserContext.Provider value={user}>
    //     <ChildA />
    //   </UserContext.Provider>

    // </>
  )
}

export default App
// export {UserContext}
export { ThemeContext }

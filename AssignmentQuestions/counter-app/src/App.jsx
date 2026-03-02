import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SearchFilter from './compoents/SearchFilter'
// import { CounterProvider } from './context/CounterContext'
// import CounterDisplay from './compoents/CounterDisplay'
// import CounterButtons from './compoents/CounterButtons'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <CounterProvider>
        <CounterDisplay/>
        <CounterButtons/>
      </CounterProvider> */}
      <SearchFilter/>
    </>
  )
}

export default App

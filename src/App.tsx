// import { useState } from 'react'
import css from './App.module.css'
import CafeInfo from './components/CafeInfo/CafeInfo'

export default function App() {
  // const [count, setCount] = useState(0)

  return (
    <div className={css.app}>
      <CafeInfo />
      </div>
  )
}


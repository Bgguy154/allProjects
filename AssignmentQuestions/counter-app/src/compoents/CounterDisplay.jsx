import React from 'react'
import { useCounter } from '../context/CounterContext'

const CounterDisplay = () => {
    const {count}=useCounter();
  return (
    <div>
        <h2>{count}</h2>
    </div>
  )
}

export default CounterDisplay
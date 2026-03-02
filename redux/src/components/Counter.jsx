import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increaseBy1, increaseBy10, decreaseBy1, decreaseBy10, increaseByValue } from '../app/counterSlice'

const Counter = () => {
  const count = useSelector(state => state.counter);
  const dispatch = useDispatch();
  return (
    <>
      <div>Counter value {count}</div>
      <button onClick={() => dispatch(increaseBy1())}>Increase By 1</button>
      <button onClick={() => dispatch(increaseBy10())}>Increase By 10</button>
      <button onClick={() => dispatch(decreaseBy1())}>decrease By 1</button>
      <button onClick={() => dispatch(decreaseBy10())}>Decrese by 10</button>
      <button onClick={() => dispatch(increaseByValue(-100))}>Increase by value</button>
    </>
  )
}

export default Counter

import React from 'react'
import MyContext from './MyContext'

const MoneyContext = (props) => {
  const name = "Tanmay"
  const money = 1000;
  return (
    <MyContext.Provider value={{ name, money }}>
      {props.children}
    </MyContext.Provider>
  )
}

export default MoneyContext


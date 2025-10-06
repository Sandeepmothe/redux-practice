import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { pizza_order, costumer_choice } from './pizzaSlice'

function PizzaView() {
    const pizzaBase = useSelector((state)=>state.pizza.pizzaBase)
    const dispatch =useDispatch()
    const [ number, setNumber]=useState(1)
  return (
    <div>
        <h2>Number of pizza base - {pizzaBase}</h2>
        <input type='number' value={number} onChange={(e)=>setNumber(e.target.value)}/>
        <button onClick={()=>dispatch(costumer_choice(number))}>Order Pizza</button>
    </div>
  )
}

export default PizzaView
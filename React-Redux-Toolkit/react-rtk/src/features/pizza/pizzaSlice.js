import {createSlice}  from '@reduxjs/toolkit'


const initialState = {
    pizzaBase:1000
}

const pizzaSlice= createSlice({
    name:'pizza',
    initialState,
    reducers:{
        pizza_order:(state)=>{
            state.pizzaBase--
        },
        costumer_choice:(state, action)=>{
            state.pizzaBase-=action.payload
        }
    }
})

export default pizzaSlice.reducer;

export const {pizza_order, costumer_choice} = pizzaSlice.actions;
const createSlice = require('@reduxjs/toolkit').createSlice;
initialState = {
    pizzaBase: 1000
}

const pizzaSlice=createSlice({
    name:'pizza',
    initialState,
    reducers:{
        pizza_order:(state)=>{
            state.pizzaBase--
        }
    }
})

console.log(pizzaSlice);
module.exports=pizzaSlice.reducer; //default export
module.exports.pizzaActions=pizzaSlice.actions; //Named export
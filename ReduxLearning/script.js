const redux = require('redux');
const createStore = redux.createStore;

const ORDER_PIZZA = 'ORDER_PIZZA'

// state
const initialState = {
    pizzaBase: 100
}

// action
function orderPizza(){
    return {type: ORDER_PIZZA}
}

//reducer
const reducer = (state = initialState, action)=>{
    switch (action.type){
        case ORDER_PIZZA:
            return {...state, pizzaBase: state.pizzaBase-1}
        default:
            return state;
    }
}

const store = createStore(reducer);

console.log('initial State', store.getState());
const subscribe = store.subscribe(()=>console.log('Updated State', store.getState()));
store.dispatch(orderPizza())
store.dispatch(orderPizza())
store.dispatch(orderPizza())
store.dispatch(orderPizza())
// console.log('Updated State', store.getState());
subscribe()
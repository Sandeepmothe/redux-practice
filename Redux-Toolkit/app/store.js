const configureStore = require('@reduxjs/toolkit').configureStore;
const pizzaReducer = require('../features/pizza/pizzaSlice')
const burgerReducer = require('../features/burger/burgerSlice')
// const reduxLogger = require('redux-logger');
const { fetchProducts } = require('../features/products/productSlice');
// const logger=reduxLogger.createLogger()
const productReducer = require('../features/products/productSlice')
const store = configureStore({
    reducer:{
        pizza:pizzaReducer,
        burger:burgerReducer,
        products:productReducer
    },
    // middleware:(getDefaultMiddle ware)=>getDefaultMiddleware().concat(logger)
})

module.exports=store;
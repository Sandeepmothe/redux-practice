import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./productSlice";

function ProductView() {
   const products =  useSelector((state)=>state.product)
   console.log(products)
   const dispatch = useDispatch()
   useEffect(()=>{
    dispatch(fetchProducts())
   }, [])
  return (
    <div>
      <h2>List of Product Titles</h2>
      <div>
        {products.loading && <h3>Loading...</h3>}
        {products.error && <h3>{products.error}</h3>}
        {products.products && products.products.map(title=><h4>{title}</h4>)}
      </div>
    </div>
  );
}

export default ProductView;

import React, { useState } from 'react'
import { useEffect } from 'react';
// import { use } from 'react';

function Fetch(){

    const [products ,setProducts] =useState([]);
    const[loading,setLoading] =useState(true);

console.log(products,"ujhgfdhdidhi");


    useEffect(()=>{
         async function getData() {    
        try {        
                let data = await fetch("https://fakestoreapi.com/products");
                let res= await data.json();
                // console.log(data);
                
                setProducts(res)
                setLoading(false)
                console.log(res);
            }
         catch (error) {
            console.log(error,"error while fetching data");         
        }
    }
        getData();
    },[])

  return (
    <div>
      <h1>Products</h1>
      <div style={{display : "flex", gap:"4px"}}>
      {products.map((item,id)=>(
        <div style={{border:"1px solid white"}}  key={id}>
        <h6>{item.title}</h6>
        <h4>{item.price}</h4>
        <p>{item.description}</p>
        </div>
      ))}
      </div>
      
    </div>
  )
}

export default Fetch;

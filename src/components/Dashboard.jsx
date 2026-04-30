import React from 'react'
import { useState } from 'react'

const Dashboard = () => {
    const [cart,setCart]= useState([])
    

    const items = [
        {
            name:"phone",
            price:10000
        },
        {
            name:"lap",
            price:20000
        },
        {
            name:"TV",
            price:30000
        },
    ]

    function addCart(index){
        const cartItems = items[index] 
        const found = cart.find((i)=>i.name===cartItems.name)

        if(found){
            setCart(cart.map((i)=>i.name===cartItems.name ? {...i,qty:i.qty+1}:i))
        }else{
    setCart([...cart, {...cartItems, qty:1}])
  }

    }
    function inc(i){
        const update1 = cart.map((itm,index)=>(
            i === index? {...itm,qty: itm.qty +1 }: itm
        )) 
        setCart(update1)
    }

    function dec (i){
        const update2 = cart.map((itm,index)=>(
            i===index?{...itm,qty:itm.qty-1}:itm
        )).filter(itm => itm.qty > 0)
        setCart(update2)
    }

  return (
    <div>
        <h1>products</h1>
        {items.map((items,index)=>
            <div key={index}>
                <h1>{items.name}</h1>
                <p>{items.price}</p>
                <button onClick={()=>addCart(index)}>Add to cart</button>
            </div>
        )}<br/><br/>

        <div>
            <h1>Cart</h1>
            {cart.length>0?cart.map((itm,i)=>(
                <div key={i}>
                    <h3>{itm.name}:{itm.price}</h3>
                    <p>quantity:{itm.qty}</p>
                    <button onClick={()=>inc(i)}>+</button>
                    <button onClick={()=>dec(i)}>-</button>
                </div>
            )):<h1>Empty</h1>}
        </div>


    </div>
  )
}

export default Dashboard
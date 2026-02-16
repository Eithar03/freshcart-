"use client";

import React, { useContext, useEffect, useState } from 'react'
import { getUserCart } from '@/CartActions/getUserCart.action';
import { removeCartItem } from '@/CartActions/removeCartItem.action';
import { toast } from 'sonner';
import { updateCartItem } from '@/CartActions/updateCartItem.action';
import { Button } from '@/components/ui/button';
import { removeCart } from '@/CartActions/removeCart.action';
import { CartContext } from '@/context/CartContext';
import { ProductCartType } from '@/types/cart.type';
import Link from 'next/link';

export default  function cart() {

const {numberOfItems , setNumberOfItems} = useContext(CartContext)!


const [isLoading , setIsLoading]  = useState(true)

const [disableFlag , setDisableFlag] = useState(false)

const[updateLoading,setUpdatLoading] = useState(false)

const [currentId , setCurrentId] = useState('')
const [cartId , setCartId] = useState('')

const [clearCartLoading, setClearCartLoading] = useState(false)

const [products,setProducts] = useState([])

const [totalPrice, setTotalPrice] =useState(0) 

  async function getUserCartProduct(){
 
  setIsLoading(true)

   const res = await getUserCart();

if (res.status === "success") {
  setCartId(res.data._id);
  setProducts(res.data.products);
  setTotalPrice(res.data.totalCartPrice);
  setIsLoading(false);
}

  }

 async function removeProductFromCart(id:string){

  setDisableFlag(true)

    const res = await removeCartItem(id)
  console.log(res);

    if(res.status == "success"){
      toast.success("product is removed successfully" ,{
        duration : 2000 ,
        position : "top-center"
      })
      setProducts(res.data.products)
      setDisableFlag(false)
      getUserCartProduct() 

      let sum = 0 
      res.data.products.forEach((product :ProductCartType)=>{
        sum+= product.count
      })

      setNumberOfItems(sum)
      

    }else{
        toast.error("product can't be removed now" ,{
        duration : 2000 ,
        position : "top-center"
      })
          setDisableFlag(false)
    }
  
  }


async  function updateCartProduct(id:string, count:string , sign : string){
setDisableFlag(true)
  setCurrentId(id)
  setUpdatLoading(true)
  const res = await updateCartItem(id , count)
    console.log(res);


    if (res.status == "success") {
      toast.success("product Qtn updated" , {
        position: "top-center",
        duration: 2000
      })
      setProducts(res.data.products)
      setUpdatLoading(false)
      setDisableFlag(false)
      getUserCartProduct()

      if (sign == "+") {
        setNumberOfItems(numberOfItems + 1)
      }else if (sign == "-") {
        setNumberOfItems(numberOfItems - 1)
      }
      
    }else {
        toast.error("product Qtn can't be updated" , {
        position: "top-center",
        duration: 2000
      })
      setUpdatLoading(false)
      setDisableFlag(false)
    }
    
  }


   async function removeUserCart(){

    setClearCartLoading(true)
    try {
      let res = await removeCart()
      console.log("Clear cart response:", res);
      
      if(res.status === "success"){
        // Clear the products immediately to update UI
        setProducts([])
        setClearCartLoading(false)
        
        // Show success toast
        toast.success("Cart cleared successfully", {
          duration: 2000,
          position: "top-center"
        })
      } else {
        setClearCartLoading(false)
        toast.error(res.message || "Failed to clear cart", {
          duration: 2000,
          position: "top-center"
        })
      }
    } catch (error) {
      console.error("Error clearing cart:", error)
      setClearCartLoading(false)
      toast.error("Failed to clear cart", {
        duration: 2000,
        position: "top-center"
      })
    }
  
  }




  useEffect(()=>{
    function flag(){
      getUserCartProduct()
    }
     flag()
  }, [])




  return (
   <>

    {isLoading ? <h1 className='text-2xl text-emerald-500 font-bold text-center mb-3'>loading.....</h1> :
     products.length > 0 ? 
    <div className='w-3/4 mx-auto'>
      <Button disabled={clearCartLoading} className=' bg-emerald-500 text-white my-4 block ms-auto disabled:bg-slate-700 disabled:text-white' onClick={()=>removeUserCart()}>{ clearCartLoading ? 'Clearing...' : 'Clear Cart'}</Button>
      <h2 className='text-2xl text-emerald-600 font-semibold text-center' >Total Price : {totalPrice}</h2>
<div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
  <table className="w-full text-sm text-left rtl:text-right text-body">
    <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
      <tr>
        <th scope="col" className="px-16 py-3">
          <span className="sr-only">Image</span>
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Product
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Qty
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Price
        </th>
        <th scope="col" className="px-6 py-3 font-medium">
          Action
        </th>
      </tr>
    </thead>
    <tbody>
      {products.map((prod : ProductCartType)=>{
        return  <tr key={prod.product.id} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
        <td className="p-4">
          <img src={prod.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt="Apple Watch" />
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {prod.product.title}
        </td>
        <td className="px-6 py-4">
          <form className="max-w-xs mx-auto">
            <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
            <div className="relative flex items-center">
<button
  disabled={disableFlag}
  onClick={() => updateCartProduct(prod.product.id, `${prod.count - 1}` , "-")}
  type="button"
  className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 disabled:bg-slate-700 disabled:text-white"
>
                <svg className="w-3 h-
                3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" /></svg>
              </button>
                {currentId == prod.product.id && updateLoading ? (
                      <i className='fas fa-spinner fa-spin mx-2'></i>
                    ) : (
                      <span className='mx-2'>{prod.count}</span>
                    )}
    
                  <button
  disabled={disableFlag}
  onClick={() => updateCartProduct(prod.product.id, `${prod.count + 1}` , "+")}
  type="button"
  className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6 disabled:bg-slate-700 disabled:text-white"
>

                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width={24} height={24} fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-7 7V5" /></svg>
              </button>
            </div>
          </form>
        </td>
        <td className="px-6 py-4 font-semibold text-heading">
          {prod.price * prod.count} EGP
        </td>
        <td className="px-6 py-4">
          <button disabled={disableFlag} className=" disabled:bg-slate-700 disabled:text-white p-2 rounded-lg font-medium text-red-600 hover:underline cursor-pointer " onClick={()=>removeProductFromCart(prod.product.id)} >Remove</button>
        </td>
      </tr>
      })}
     
      
    </tbody>
  </table>
</div>

     <Link href={`/checkout/${cartId}`} className="block ms-auto my-6">
  <Button className="bg-emerald-600 text-white w-full">
    Checkout
  </Button>
</Link>

     

   </div> : <h1 className='text-2xl text-emerald-500 font-bold text-center'>No products in your cart</h1>}

   
   
   
   </>
  )
}

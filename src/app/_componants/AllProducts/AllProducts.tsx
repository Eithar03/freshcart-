import React from 'react'
import { getAllProducts } from '@/api/allProducts.api'
import SingleProduct from '../singleProduct/SingleProduct'
import { Product } from '@/types/product.type'


export default async function AllProducts() {

const data = await getAllProducts()

// console.log(x);

  return <>
<div className="container w-[80%] mx-auto mt-12">
    <div className="flex flex-wrap">
        {data?.data?.map((prod : Product) =>{
    return <SingleProduct key={prod.id} product = {prod}/>


  })}
    </div>
</div>
  
  </>
}

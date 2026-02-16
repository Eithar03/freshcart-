import React from 'react'

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getAllProducts } from '@/api/allProducts.api'
import SingleProduct from "../_componants/singleProduct/SingleProduct"
import { Product } from '@/types/product.type'


export default async function Products(){

const data = await getAllProducts()


  return (
<>
<div className="container w-[80%] mx-auto">

<div className="flex flex-wrap">

  {/* {data.data.map((prod: any) => {
    return <SingleProduct product = {prod} /> */}

     {data?.data?.map((prod : Product) => (
   <SingleProduct key={prod.id} product={prod} />
 ))}




</div>
</div>


</>

  )}

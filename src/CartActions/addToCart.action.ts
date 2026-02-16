"use server";
import { getMyToken } from "@/utilities/getMyToken";

  export async function addToCart(id:string){

    const token = await getMyToken()

    if(!token) return { status: "error", message: "you must login first", data: {} };
        
      const res =  await fetch("https://ecommerce.routemisr.com/api/v2/cart" , {
            method :"POST" ,
            headers : {
                token , 
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                productId : id
            })
        })

        if (!res.ok) {
          return { status: "error", message: "Failed to add to cart", data: {} };
        }

        const payload  = await res.json()
        return { status: "success", message: "Added to cart", data: payload };
        
}
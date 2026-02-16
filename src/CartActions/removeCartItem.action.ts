"use server";
import { getMyToken } from "@/utilities/getMyToken";

export async function removeCartItem(id : string){

    const token = await getMyToken()
     if(!token) return { status: "error", message: "you must login first", data: { products: [] } };

          const res = await   fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}` , {
            method : "DELETE" ,
            headers : {
                token,
                "content-Type" : "application/json"
            }
        })    
        
        if (!res.ok) {
          return { status: "error", message: "Failed to remove item", data: { products: [] } };
        }
        
        const payload = await res.json()
        return { status: "success", message: "Item removed", data: payload.data || { products: [] } };
}
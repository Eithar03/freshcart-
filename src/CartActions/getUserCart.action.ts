"use server";
import { getMyToken } from "@/utilities/getMyToken";


 export async function getUserCart(){

    const token = await getMyToken()

    if(!token) return { status: "error", message: "you must login first", data: { products: [] } };

     const res = await   fetch("https://ecommerce.routemisr.com/api/v1/cart" , {
            method : "GET" ,
            headers : {
                token,
                "content-Type" : "application/json"
            }
        })    
        
        if (!res.ok) {
          return { status: "error", message: "Failed to fetch cart", data: { products: [] } };
        }
        
        const payload = await res.json()
        return { status: "success", message: "Cart fetched", data: payload.data || { products: [] } };
}
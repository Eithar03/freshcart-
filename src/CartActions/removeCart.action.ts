"use server";
import { getMyToken } from "@/utilities/getMyToken"

export async function removeCart() {

  const token = await getMyToken()
  if (!token) throw new Error("you must login first")

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/cart",
    {
      method: "DELETE",
      headers: {
        token,
        "Content-Type": "application/json"
      },
    }
  )

  if (!res.ok) {
    return { status: "error", message: "Failed to clear cart", data: {} }
  }

  const payload = await res.json()
  return { status: "success", message: "Cart cleared", data: payload }
}

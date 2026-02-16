import { getMyToken } from "@/utilities/getMyToken"

export async function updateCartItem(id: string, count: string) {

  const token = await getMyToken()
  if (!token) return { status: "error", message: "you must login first", data: { products: [] } };

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
    {
      method: "PUT",
      headers: {
        token,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        count: count
      })
    }
  )

  if (!res.ok) {
    return { status: "error", message: "Failed to update item", data: { products: [] } };
  }

  const payload = await res.json()
  return { status: "success", message: "Item updated", data: payload.data || { products: [] } };
}

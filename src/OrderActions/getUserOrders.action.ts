"use server";
import { getMyToken } from "@/utilities/getMyToken";

export async function getUserOrders() {

  const token = await getMyToken();
  if (!token) return { status: "error", message: "you must login first", data: [] };

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/orders", {
    method: "GET",
    headers: {
      token,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    return { status: "error", message: "Failed to fetch orders", data: [] };
  }

  const payload = await res.json();
  return { status: "success", message: "Orders fetched", data: payload.data || [] };
}

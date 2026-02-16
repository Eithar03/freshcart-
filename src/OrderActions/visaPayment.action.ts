"use server";
import { getMyToken } from "@/utilities/getMyToken";

export async function visaPayment(shippingAddress: {
  details: string;
  phone: string;
  city: string;
}) {
  const token = await getMyToken();
  if (!token) return { status: "error", message: "you must login first" };

  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/orders", {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress,
        paymentMethodType: "visa",
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      return { 
        status: "error", 
        message: errorData.message || "Payment failed" 
      };
    }

    const payload = await res.json();
    return { 
      status: "success", 
      message: "Order placed successfully", 
      data: payload,
    };
  } catch {}
}

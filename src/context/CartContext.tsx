"use client";

import { getUserCart } from "@/CartActions/getUserCart.action";
import { createContext, useEffect, useState, ReactNode } from "react";

/* ========= Types ========= */

type CartProduct = {
  count: number;
};

type CartResponse = {
  status: string;
  data: {
    products: CartProduct[];
  };
};

type CartContextType = {
  numberOfItems: number;
  setNumberOfItems: React.Dispatch<React.SetStateAction<number>>;
};

/* ========= Context ========= */

export const CartContext = createContext<CartContextType | null>(null);

type Props = {
  children: ReactNode;
};

export default function CartcontextProvider({ children }: Props) {
  const [numberOfItems, setNumberOfItems] = useState<number>(0);

  async function getLoggedUserCart() {
    try {
      const res: CartResponse = await getUserCart();

      if (res.status === "success") {
        let sum = 0;

        res.data.products.forEach((product) => {
          sum += product.count;
        });

        setNumberOfItems(sum);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    function flag(){
         getLoggedUserCart()
    }flag()
  }, []);

  return (
    <CartContext.Provider value={{ numberOfItems, setNumberOfItems }}>
      {children}
    </CartContext.Provider>
  );
}

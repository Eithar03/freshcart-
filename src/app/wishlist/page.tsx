"use client";
import React, { useEffect, useState, useContext } from "react";
import { getUserWishlist } from "@/WishlistAction/getUserWishlist.action";
import { removeWishlistItem } from "@/WishlistAction/removeWishlistItem.action";
import { addToCart } from "@/CartActions/addToCart.action";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/WishlistContext/WishlistContext";
import { CartContext } from "@/context/CartContext";
import Link from "next/link";

export default function Wishlist() {
  const [isLoading, setIsLoading] = useState(true);
  const [disableFlag, setDisableFlag] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const { removeFromWishlist } = useWishlist();
  const { numberOfItems, setNumberOfItems } = useContext(CartContext)!;

  async function getWishlistProducts() {
    setIsLoading(true);
    try {
      const res = await getUserWishlist();
      if (res.status === "success") {
        setProducts(res.data || []);
      }
    } catch (error) {
      console.error("Failed to load wishlist:", error);
      toast.error("Failed to load wishlist", {
        duration: 2000,
        position: "top-center",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function removeProductFromWishlist(id: string) {
    setDisableFlag(true);
    try {
      const res = await removeWishlistItem(id);
      if (res.status === "success") {
        toast.success("Product removed from wishlist", {
          duration: 2000,
          position: "top-center",
        });
        removeFromWishlist(id);
        setProducts(products.filter((prod) => prod.id !== id));
      } else {
        toast.error("Failed to remove product", {
          duration: 2000,
          position: "top-center",
        });
      }
    } catch (error) {
      console.error("Error removing product:", error);
      toast.error("Something went wrong", {
        duration: 2000,
        position: "top-center",
      });
    } finally {
      setDisableFlag(false);
    }
  }

  async function addProductToCart(id: string) {
    setDisableFlag(true);
    try {
      const res = await addToCart(id);
      if (res.status === "success") {
        // Remove from wishlist after successfully adding to cart
        const removeRes = await removeWishlistItem(id);
        if (removeRes.status === "success") {
          toast.success("Product added to cart and removed from wishlist", {
            duration: 2000,
            position: "top-center",
          });
          removeFromWishlist(id);
          setProducts(products.filter((prod) => prod.id !== id));
        } else {
          toast.success("Product added to cart", {
            duration: 2000,
            position: "top-center",
          });
        }
        // Update cart count
        setNumberOfItems(numberOfItems + 1);
      } else {
        toast.error("Failed to add product to cart", {
          duration: 2000,
          position: "top-center",
        });
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("Something went wrong", {
        duration: 2000,
        position: "top-center",
      });
    } finally {
      setDisableFlag(false);
    }
  }

  useEffect(() => {
    getWishlistProducts();
  }, []);

  return (
    <>
      {isLoading ? (
        <h1 className="text-2xl text-emerald-500 font-bold text-center my-12">
          loading.....
        </h1>
      ) : products.length > 0 ? (
        <div className="w-3/4 mx-auto my-12">
          <h1 className="text-3xl font-bold mb-6 text-emerald-600">
            My Wishlist
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((prod) => (
              <div
                key={prod.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <Link href={`/products/${prod.id}`}>
                  <div className="relative w-full h-48 bg-gray-100">
                    <img
                      src={prod.imageCover}
                      alt={prod.title}
                      className="w-full h-full object-cover "
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg line-clamp-2 mb-2">
                      {prod.title}
                    </h3>
                    <p className="text-emerald-600 font-semibold mb-2">
                      {prod.category?.name}
                    </p>
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-lg">
                        {prod.price} EGP
                      </span>
                      <span className="text-yellow-400">
                        <i className="fa fa-star"></i> {prod.ratingsAverage}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="p-4 pt-0 flex gap-2">
                  <button
                    disabled={disableFlag}
                    className="flex-1 p-2 rounded-lg font-medium text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-700 disabled:text-white transition-all"
                    onClick={() => addProductToCart(prod.id)}
                  >
                    Add to Cart
                  </button>
                  <button
                    disabled={disableFlag}
                    className="flex-1 p-2 rounded-lg font-medium text-red-600 hover:text-red-700 hover:bg-red-50 disabled:bg-slate-700 disabled:text-white transition-all"
                    onClick={() => removeProductFromWishlist(prod.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center my-24">
          <h1 className="text-3xl text-emerald-500 font-bold mb-4">
            Your wishlist is empty
          </h1>
          <p className="text-gray-600 mb-6">
            Add products to your wishlist to see them here
          </p>
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      )}
    </>
  );
}
 
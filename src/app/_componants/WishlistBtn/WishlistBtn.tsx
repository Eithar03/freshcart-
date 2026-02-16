"use client";
import { addToWishlist } from "@/WishlistAction/addToWishlist.action";
import { removeWishlistItem } from "@/WishlistAction/removeWishlistItem.action";
import { useWishlist } from "@/WishlistContext/WishlistContext";
import React, { useState } from "react";
import { toast } from "sonner";

export default function WishlistBtn({ id }: { id: string }) {
  const { isInWishlist, addToWishlist: addToWishlistContext, removeFromWishlist } = useWishlist();
  const [isLoading, setIsLoading] = useState(false);

  const inWishlist = isInWishlist(id);

  async function handleWishlistClick() {
    setIsLoading(true);

    try {
      let res;
      if (inWishlist) {
        // Remove from wishlist
        res = await removeWishlistItem(id);
        if (res.status === "success") {
          removeFromWishlist(id);
          toast.success("Removed from wishlist", {
            duration: 2000,
            position: "top-center",
          });
        } else {
          toast.error(res.message || "Failed to remove from wishlist", {
            duration: 2000,
            position: "top-center",
          });
        }
      } else {
        // Add to wishlist
        res = await addToWishlist(id);
        if (res.status === "success") {
          addToWishlistContext(id);
          toast.success("Added to wishlist", {
            duration: 2000,
            position: "top-center",
          });
        } else {
          toast.error(res.message || "Failed to add to wishlist", {
            duration: 2000,
            position: "top-center",
          });
        }
      }
    } catch (error) {
      console.error("Wishlist error:", error);
      toast.error("Something went wrong", {
        duration: 2000,
        position: "top-center",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <button
      onClick={handleWishlistClick}
      disabled={isLoading}
      className={`p-2 rounded-lg transition-all duration-200 ${
        inWishlist
          ? "text-red-500 hover:text-red-600"
          : "text-gray-400 hover:text-red-400"
      } disabled:opacity-50 disabled:cursor-not-allowed`}
      title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      <i
        className={`fa-heart ${inWishlist ? "fa-solid" : "fa-regular"} text-xl`}
      ></i>
    </button>
  );
}

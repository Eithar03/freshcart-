"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { getUserWishlist } from "@/WishlistAction/getUserWishlist.action";

interface WishlistContextType {
  wishlistIds: Set<string>;
  isLoading: boolean;
  addToWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await getUserWishlist();
        if (res.status === "success" && res.data) {
    const ids: string[] = res.data.map((item: WishlistItem) => item.id);
          setWishlistIds(new Set<string>(ids));
        } else {
          // Handle error response - user not logged in or other error
          console.log("Wishlist fetch failed:", res.message);
        }
      } catch (error) {
        console.error("Failed to load wishlist:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchWishlist();
  }, []);

  const addToWishlist = (productId: string) => {
    setWishlistIds((prev) => new Set(prev).add(productId));
  };

  const removeFromWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const newSet = new Set(prev);
      newSet.delete(productId);
      return newSet;
    });
  };

  const isInWishlist = (productId: string) => {
    return wishlistIds.has(productId);
  };

  return (
    <WishlistContext.Provider
      value={{ wishlistIds, isLoading, addToWishlist, removeFromWishlist, isInWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }
  return context;
}

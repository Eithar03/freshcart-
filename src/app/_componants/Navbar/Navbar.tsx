"use client";

import React, { useContext, useCallback, useMemo } from 'react'
import Link from 'next/link'
import { signOut, useSession } from 'next-auth/react';
import { CartContext } from '@/context/CartContext';

function Navbar() {

    const { numberOfItems } = useContext(CartContext)!;
    const { data: session } = useSession();

    const logOut = useCallback(() => {
        signOut({
            callbackUrl: "/login"
        });
    }, []);

 
    const cartBadge = useMemo(() => {
        if (numberOfItems > 0) {
            return (
                <span className='absolute -top-2 -right-2 flex justify-center bg-white text-black rounded-lg w-5 h-5 text-xs'>
                    {numberOfItems}
                </span>
            );
        }
        return null;
    }, [numberOfItems]);

    return (
        <nav className='bg-emerald-500 text-white fixed start-0 top-0 end-0 z-50'>
            <div className="container w-full lg:w-[80%] mx-auto p-2 flex flex-col lg:flex-row justify-between items-center">
                <div className="left">
                    <ul className='flex gap-2 lg:gap-4 items-center'>
                        <i className="fa-solid fa-cart-arrow-down"></i>
                        <li className='text-lg lg:text-2xl'>
                            <Link href="/" className="your-classes">Fresh Cart</Link>
                        </li>
                        <li><Link href="/">Home</Link></li>

                        {session && (
                            <li>
                                <Link className='relative' href="/cart">
                                    Cart {cartBadge}
                                </Link>
                            </li>
                        )}

                        <li><Link href="/products">Products</Link></li>
                        <li><Link href="/categories">Categories</Link></li>
                        <li><Link href="/brands">Brands</Link></li>

                        {session && (
                            <>
                                <li><Link href="/wishlist">Wishlist</Link></li>
                                <li><Link href="/allorders">Orders</Link></li>
                            </>
                        )}
                    </ul>
                </div>

                <div className="right">
                    <ul className='flex gap-4 items-center'>
                        {!session ? (
                            <>
                                <li><i className="fa-brands fa-facebook-f"></i></li>
                                <li><i className="fa-brands fa-twitter"></i></li>
                                <li><i className="fa-brands fa-youtube"></i></li>
                                <li><i className="fa-brands fa-instagram"></i></li>
                                <li><i className="fa-brands fa-linkedin"></i></li>

                                <li><Link href="/login">Login</Link></li>
                                <li><Link href="/register">Register</Link></li>
                            </>
                        ) : (
                            <>
                                <li onClick={logOut} className='cursor-pointer'>Signout</li>
                                <li>Hello, {session?.user.name}</li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default React.memo(Navbar);

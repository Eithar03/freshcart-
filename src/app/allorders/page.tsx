"use client";

import { useEffect, useState } from 'react';
import { getUserOrders } from '@/OrderActions/getUserOrders.action';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface Product {
  _id: string;
  title: string;
  price: number;
}

interface Order {
  _id: string;
  cartItems: Array<{
    count: number;
    _id: string;
    product: Product;
    price: number;
  }>;
  totalOrderPrice: number;
  paymentMethodType: string;
  isDelivered: boolean;
  createdAt: string;
  shippingAddress: {
    details: string;
    phone: string;
    city: string;
  };
}

export default function AllOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await getUserOrders();
        
        if (res.status === "success") {
          setOrders(res.data);
        } else {
          toast.error(res.message, {
            duration: 3000,
            position: "top-center"
          });
          if (res.message === "you must login first") {
            router.push("/login");
          }
        }
      } catch (error) {
        toast.error("Failed to fetch orders", {
          duration: 3000,
          position: "top-center"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [router]);

  if (loading) {
    return (
      <div className='w-[80%] mx-auto my-20'>
        <p className='text-center text-xl'>Loading orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className='w-[80%] mx-auto my-20'>
        <h2 className='text-2xl font-semibold text-center mb-4'>My Orders</h2>
        <p className='text-center text-gray-500'>No orders yet</p>
      </div>
    );
  }

  return (
    <div className='w-[80%] mx-auto my-20'>
      <h2 className='text-2xl font-semibold mb-6'>My Orders</h2>
      
      <div className='space-y-6'>
        {orders.map((order) => (
          <div key={order._id} className='border rounded-lg p-4 shadow'>
            <div className='mb-4 flex justify-between items-center'>
              <div>
                <p className='text-sm text-gray-600'>Order ID: {order._id}</p>
                <p className='text-sm text-gray-600'>
                  Date: {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className='text-right'>
                <p className='text-lg font-semibold'>
                  Total: ${order.totalOrderPrice}
                </p>
                <p className='text-sm'>
                  Payment: {order.paymentMethodType}
                </p>
                <p className={`text-sm font-semibold ${order.isDelivered ? 'text-green-600' : 'text-yellow-600'}`}>
                  Status: {order.isDelivered ? 'Delivered' : 'Pending'}
                </p>
              </div>
            </div>

            {order.shippingAddress && (
              <div className='mb-4 p-3 bg-gray-50 rounded'>
                <p className='font-semibold mb-2'>Shipping Address</p>
                <p className='text-sm'>{order.shippingAddress.details}</p>
                <p className='text-sm'>{order.shippingAddress.city}</p>
                <p className='text-sm'>{order.shippingAddress.phone}</p>
              </div>
            )}

            <div>
              <p className='font-semibold mb-2'>Items</p>
              <div className='space-y-2'>
                {order.cartItems.map((item) => (
                  <div key={item._id} className='flex justify-between items-center p-2 bg-gray-50 rounded'>
                    <div>
                      <p className='text-sm font-medium'>{item.product.title}</p>
                      <p className='text-xs text-gray-600'>Quantity: {item.count}</p>
                    </div>
                    <div className='text-right'>
                      <p className='text-sm font-semibold'>${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

